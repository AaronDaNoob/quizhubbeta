import { withSession } from './cdp.js'
import { getSelectors, BANNER_PATTERNS, isVisibleBannerScript } from './claude-dom.js'
import { domToMarkdown } from './markdown.js'

// Serialize operations per tab with a queue so two concurrent sends never interleave
const tabQueues = new Map<string, Promise<any>>()

function queueOperation<T>(tabKey: string, fn: () => Promise<T>): Promise<T> {
  const current = tabQueues.get(tabKey) || Promise.resolve()
  const next = current.then(fn, fn)
  tabQueues.set(tabKey, next)
  return next
}

export interface SendMessageOptions {
  userDataDir: string
  port: number
  tabId: string
  text: string
  onChunk?: (payload: { tabKey: string; text: string }) => void
}

export async function sendMessage(opts: SendMessageOptions): Promise<{ ok: boolean; response?: string; error?: string; tabId?: string }> {
  const tabKey = `${opts.port}:${opts.tabId}`
  return queueOperation(tabKey, async () => {
    return withSession(opts.userDataDir, opts.port, opts.tabId, async (session, usedTabId) => {
      const selectors = await getSelectors(opts.userDataDir)

      // 1. Check page for login/challenge or limit banners
      const checkCode = `(() => ({ login: /Log in to Claude|Verify you are human|Just a moment/i.test(document.body.innerText || '') || location.pathname.includes('/login') }))()`
      const checkRes = await session.evaluate(checkCode)
      if (checkRes?.login) return { ok: false, error: 'Not signed in to Claude in this tab', tabId: usedTabId }
      const baseline = await session.evaluate(`(() => Array.from(document.querySelectorAll('[role="alert"],[aria-live="assertive"],[data-testid*="error"],[data-testid*="limit"]')).map(e => (e.innerText || '').trim()).filter(Boolean))()`)
      const sentAt = Date.now()
      console.log(`[CDP] Message send started at ${new Date(sentAt).toISOString()}; baseline banners: ${JSON.stringify(baseline)}`)

      // 2. If stop button is present, wait up to 60s for it to disappear
      const stopSels = selectors.stop
      const waitStopStart = Date.now()
      let isBusy = true
      while (Date.now() - waitStopStart < 60000) {
        const busyCheck = `
          (() => {
            const sels = ${JSON.stringify(stopSels)};
            for (const s of sels) {
              if (document.querySelector(s)) return true;
            }
            return false;
          })()
        `
        const busy = await session.evaluate(busyCheck)
        if (!busy) {
          isBusy = false
          break
        }
        await new Promise(r => setTimeout(r, 1000))
      }
      if (isBusy) {
        return { ok: false, error: 'Claude is busy', tabId: usedTabId }
      }

      // 3. Record assistant and user message counts
      const getCountsCode = `
        (() => {
          const uSels = ${JSON.stringify(selectors.userMessages)};
          const aSels = ${JSON.stringify(selectors.assistantMessages)};
          let uCount = 0; let aCount = 0;
          for (const s of uSels) { uCount += document.querySelectorAll(s).length; }
          for (const s of aSels) { aCount += document.querySelectorAll(s).length; }
          return { uCount, aCount };
        })()
      `
      const initialCounts = await session.evaluate(getCountsCode) || { uCount: 0, aCount: 0 }

      // 4. Focus input, clear text, insert text
      const inputSels = JSON.stringify(selectors.input)
      const focusAndClearCode = `
        (() => {
          const sels = ${inputSels};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          if (!el) return { success: false, error: 'Input element not found' };
          el.focus();
          if (el.contentEditable === 'true') {
            document.execCommand('selectAll', false, null);
            document.execCommand('delete', false, null);
            el.innerHTML = '';
          } else {
            el.value = '';
          }
          return { success: true };
        })()
      `
      const prepRes = await session.evaluate(focusAndClearCode)
      if (!prepRes?.success) {
        return { ok: false, error: prepRes?.error || 'Chat input element not found', tabId: usedTabId }
      }

      // Insert text line by line or via CDP Input.insertText
      const lines = opts.text.split('\n')
      for (let i = 0; i < lines.length; i++) {
        if (i > 0) {
          await session.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', windowsVirtualKeyCode: 13, modifiers: 8 })
          await session.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', windowsVirtualKeyCode: 13, modifiers: 8 })
        }
        if (lines[i]) {
          await session.send('Input.insertText', { text: lines[i] })
        }
      }

      // Verify input text equals sent text (normalize whitespace)
      const verifyInputCode = `
        (() => {
          const sels = ${inputSels};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          const val = el ? (el.innerText || el.value || '') : '';
          return val.trim();
        })()
      `
      const typedText = await session.evaluate(verifyInputCode)
      if (!typedText || typedText.replace(/\s+/g, ' ').trim() !== opts.text.replace(/\s+/g, ' ').trim()) {
        // Fallback to execCommand
        const fallbackCode = `
          (() => {
            const sels = ${inputSels};
            let el = null;
            for (const s of sels) {
              el = document.querySelector(s);
              if (el) break;
            }
            if (!el) return false;
            el.focus();
            document.execCommand('insertText', false, ${JSON.stringify(opts.text)});
            return true;
          })()
        `
        await session.evaluate(fallbackCode)
      }

      // 5. Wait until send button enabled, click or Enter
      const sendSels = JSON.stringify(selectors.send)
      const submitCode = `
        (() => {
          const sendSels = ${sendSels};
          let btn = null;
          for (const s of sendSels) {
            btn = document.querySelector(s);
            if (btn && !btn.disabled) break;
          }
          if (btn && !btn.disabled) {
            btn.click();
            return { submitted: true, method: 'button' };
          }
          const sels = ${inputSels};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          if (el) {
            el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
            el.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
            return { submitted: true, method: 'enter' };
          }
          return { submitted: false, error: 'Send button and input not found for submission' };
        })()
      `
      const submitRes = await session.evaluate(submitCode)
      if (!submitRes?.submitted) {
        return { ok: false, error: submitRes?.error || 'Send button not found or disabled', tabId: usedTabId }
      }

      // Verify user message count increased within 5s
      const submitStart = Date.now()
      let submittedOk = false
      while (Date.now() - submitStart < 5000) {
        await new Promise(r => setTimeout(r, 300))
        const counts = await session.evaluate(getCountsCode) || { uCount: 0, aCount: 0 }
        if (counts.uCount > initialCounts.uCount) {
          submittedOk = true
          break
        }
      }
      if (!submittedOk) return { ok: false, error: 'Message was typed but not submitted', tabId: usedTabId }

      // Wait for a real response before treating a new, visible banner as actionable.
      const bannerStart = Date.now()
      let bannerError: string | null = null
      while (Date.now() - bannerStart < 8000) {
        const responseStarted = await session.evaluate(`(() => document.querySelectorAll(${JSON.stringify(selectors.assistantMessages.join(','))}).length > ${initialCounts.aCount})()`)
        if (responseStarted) break
        for (const [kind, patterns] of Object.entries(BANNER_PATTERNS)) {
          const result = await session.evaluate(isVisibleBannerScript(patterns.map(pattern => pattern.source), selectors.errorBanners, baseline))
          if (result) { console.error(`[CDP] ${kind} banner at ${new Date().toISOString()}:`, result); bannerError = kind === 'limit' ? `Claude usage limit: ${result.text}` : `Claude error: ${result.text}`; break }
        }
        if (bannerError) break
        await new Promise(r => setTimeout(r, 500))
      }
      if (bannerError) return { ok: false, error: bannerError, tabId: usedTabId }

      // 6. Capture reply: poll assistant message
      const replyStart = Date.now()
      const timeoutMs = 180000
      let lastText = ''
      let stableTicks = 0
      let finalMarkdown = ''

      while (Date.now() - replyStart < timeoutMs) {
        await new Promise(r => setTimeout(r, 250))

        const stateCheckCode = `
          (() => {
            const stopSels = ${JSON.stringify(selectors.stop)};
            let hasStop = false;
            for (const s of stopSels) {
              if (document.querySelector(s)) { hasStop = true; break; }
            }
            const aSels = ${JSON.stringify(selectors.assistantMessages)};
            let nodes = [];
            for (const s of aSels) {
              const found = document.querySelectorAll(s);
              if (found.length > 0) { nodes = Array.from(found); break; }
            }
            if (nodes.length === 0) return { hasStop, html: '' };
            const last = nodes[nodes.length - 1];
            return { hasStop, html: last.innerHTML || '' };
          })()
        `
        const stateRes = await session.evaluate(stateCheckCode)
        const html = stateRes?.html || ''
        const markdown = domToMarkdown(html)

        if (markdown && markdown !== lastText) {
          lastText = markdown
          stableTicks = 0
          if (opts.onChunk) {
            opts.onChunk({ tabKey, text: markdown })
          }
        } else if (markdown && markdown === lastText) {
          stableTicks++
        }

        const stopGone = !stateRes?.hasStop
        // Complete when stop button is gone AND text stable for 1500ms (6 ticks of 250ms)
        if (stopGone && stableTicks >= 6 && lastText.length > 0) {
          finalMarkdown = lastText
          break
        }

        // Hard stop if stop button gone and we have text for 3 seconds
        if (stopGone && stableTicks >= 12) {
          finalMarkdown = lastText
          break
        }
      }

      if (!finalMarkdown && lastText) {
        finalMarkdown = lastText
      }

      return {
        ok: true,
        response: finalMarkdown,
        tabId: usedTabId
      }
    })
  })
}

export async function stopGeneration(userDataDir: string, port: number, tabId: string): Promise<boolean> {
  return withSession(userDataDir, port, tabId, async (session) => {
    const selectors = await getSelectors(userDataDir)
    const stopSels = JSON.stringify(selectors.stop)
    const code = `
      (() => {
        const sels = ${stopSels};
        for (const s of sels) {
          const btn = document.querySelector(s);
          if (btn) { btn.click(); return true; }
        }
        return false;
      })()
    `
    return await session.evaluate(code)
  })
}

export async function newChat(userDataDir: string, port: number, tabId: string): Promise<boolean> {
  return withSession(userDataDir, port, tabId, async (session, usedTabId) => {
    await session.send('Page.navigate', { url: 'https://claude.ai/new' })
    // Wait for input to be ready
    const selectors = await getSelectors(userDataDir)
    const inputSels = JSON.stringify(selectors.input)
    const start = Date.now()
    while (Date.now() - start < 10000) {
      await new Promise(r => setTimeout(r, 500))
      const found = await session.evaluate(`
        (() => {
          const sels = ${inputSels};
          for (const s of sels) {
            if (document.querySelector(s)) return true;
          }
          return false;
        })()
      `)
      if (found) return true
    }
    return false
  })
}

export async function insertDraft(userDataDir: string, port: number, tabId: string, text: string): Promise<{ ok: boolean; error?: string }> {
  return withSession(userDataDir, port, tabId, async (session) => {
    const selectors = await getSelectors(userDataDir)
    const inputSels = JSON.stringify(selectors.input)
    const focusCode = `
      (() => {
        const sels = ${inputSels};
        let el = null;
        for (const s of sels) {
          el = document.querySelector(s);
          if (el) break;
        }
        if (!el) return false;
        el.focus();
        if (el.contentEditable === 'true') {
          document.execCommand('selectAll', false, null);
          document.execCommand('delete', false, null);
          el.innerHTML = '';
        } else {
          el.value = '';
        }
        return true;
      })()
    `
    const ok = await session.evaluate(focusCode)
    if (!ok) return { ok: false, error: 'Input element not found' }

    await session.send('Input.insertText', { text })
    return { ok: true }
  })
}

export async function pingTab(userDataDir: string, port: number, tabId: string): Promise<{ ok: boolean; ms?: number; error?: string }> {
  const start = Date.now()
  try {
    return await withSession(userDataDir, port, tabId, async (session) => {
      await session.evaluate('1')
      const ms = Date.now() - start
      return { ok: true, ms }
    })
  } catch (err: any) {
    return { ok: false, error: err.message || 'Unreachable' }
  }
}

export async function getUsageInfo(userDataDir: string, port: number, tabId: string): Promise<{ usageText?: string }> {
  try {
    return await withSession(userDataDir, port, tabId, async (session) => {
      const code = `
        (() => {
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          let node;
          while (node = walker.nextNode()) {
            const t = node.nodeValue ? node.nodeValue.trim() : '';
            if (t && (t.includes('/5') || t.includes('%') || t.toLowerCase().includes('remaining') || t.toLowerCase().includes('messages left') || t.toLowerCase().includes('limit')) && t.length < 50) {
              return { usageText: t };
            }
          }
          return {};
        })()
      `
      return await session.evaluate(code)
    })
  } catch {
    return {}
  }
}
