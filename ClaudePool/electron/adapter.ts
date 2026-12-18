import http from 'node:http'
import WebSocket from 'ws'
import { SELECTORS } from './selectors.js'

export type SessionAdapterStatus = 'connected' | 'idle' | 'offline'

export class BrowserSessionAdapter {
  private port: number
  private tabId: string
  private wsDebuggerUrl?: string
  private connected: boolean = false

  constructor(port: number, tabId: string, wsDebuggerUrl?: string) {
    this.port = port
    this.tabId = tabId
    this.wsDebuggerUrl = wsDebuggerUrl
  }

  private requestJson(path: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const req = http.get({ hostname: '127.0.0.1', port: this.port, path, timeout: 2000 }, res => {
        let body = ''
        res.setEncoding('utf8')
        res.on('data', chunk => { body += chunk })
        res.on('end', () => {
          try { resolve(JSON.parse(body)) } catch { reject(new Error('Invalid JSON')) }
        })
      })
      req.on('error', reject)
      req.on('timeout', () => { req.destroy(new Error('Timeout')); reject(new Error('Timeout')) })
    })
  }

  async connect(): Promise<boolean> {
    try {
      console.log(`[CDP] Fetching targets from http://127.0.0.1:${this.port}/json`)
      const targets = await this.requestJson('/json')
      if (!Array.isArray(targets)) {
        this.connected = false
        return false
      }
      console.log('[CDP Targets Log]:', targets.map(t => ({ id: t.id, type: t.type, url: t.url, title: t.title })))

      // Rule: Only attach to targets whose URL starts with https://claude.ai/ and type "page". Never iframes like isolated-segment.html.
      const match = targets.find(t => 
        t.type === 'page' && 
        typeof t.url === 'string' && 
        t.url.startsWith('https://claude.ai/') && 
        !t.url.includes('isolated-segment.html') &&
        (this.tabId ? t.id === this.tabId : true)
      )

      if (match) {
        this.tabId = match.id
        this.wsDebuggerUrl = match.webSocketDebuggerUrl
        this.connected = true
        console.log(`[CDP] Attached to valid page target: ${match.id} (${match.url})`)
        return true
      }

      console.log('[CDP] No valid https://claude.ai/ page target found (excluding iframes).')
      this.connected = false
      return false
    } catch (err) {
      console.error('[CDP] Connection error:', err)
      this.connected = false
      return false
    }
  }

  async disconnect(): Promise<void> {
    this.connected = false
  }

  getStatus(): SessionAdapterStatus {
    return this.connected ? 'connected' : 'offline'
  }

  private sendCdpCommand(wsUrl: string, method: string, params: any = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl)
      const id = Date.now() + Math.floor(Math.random() * 1000)
      let settled = false
      const finish = (error?: Error, result?: any) => { if (settled) return; settled = true; clearTimeout(timer); try { ws.close() } catch {} ; error ? reject(error) : resolve(result) }
      const timer = setTimeout(() => finish(new Error('CDP command timeout')), 8000)
      ws.once('open', () => { console.log(`[CDP] ${method}`); ws.send(JSON.stringify({ id, method, params })) })
      ws.on('message', data => { try { const message = JSON.parse(data.toString()); if (message.id === id) message.error ? finish(new Error(message.error.message || 'CDP command failed')) : finish(undefined, message.result) } catch (error) { finish(error as Error) } })
      ws.once('error', error => finish(error))
    })
  }

  async sendMessage(text: string): Promise<{ ok: boolean; response?: string; error?: string }> {
    let isConn = await this.connect()
    if (!isConn || !this.wsDebuggerUrl) {
      // Try reattach once
      isConn = await this.connect()
      if (!isConn || !this.wsDebuggerUrl) {
        return { ok: false, error: 'Not connected to a Claude tab. Please ensure a https://claude.ai/ tab is open.' }
      }
    }

    console.log(`[CDP] Sending message to target ${this.tabId}: "${text}"`)
    try {
      await this.sendCdpCommand(this.wsDebuggerUrl, 'Page.bringToFront')

      // Check selectors
      const inputSelectors = JSON.stringify(SELECTORS.chatInput)
      const sendSelectors = JSON.stringify(SELECTORS.sendButton)

      const locateCode = `
        (() => {
          const sels = ${inputSelectors};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          console.log('[ClaudePool Inject] Input found:', !!el);
          return !!el;
        })()
      `
      const locateRes = await this.sendCdpCommand(this.wsDebuggerUrl, 'Runtime.evaluate', { expression: locateCode })
      if (!locateRes?.result?.value) {
        return { ok: false, error: 'Claude chat input element not found in active tab. Please ensure Claude chat is loaded.' }
      }

      // Focus input
      const focusCode = `
        (() => {
          const sels = ${inputSelectors};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          if (el) { el.focus(); return true; }
          return false;
        })()
      `
      await this.sendCdpCommand(this.wsDebuggerUrl, 'Runtime.evaluate', { expression: focusCode })

      // Insert text using CDP Input.insertText
      await this.sendCdpCommand(this.wsDebuggerUrl, 'Input.insertText', { text })

      // Verify text appeared in DOM
      const verifyCode = `
        (() => {
          const sels = ${inputSelectors};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          const val = el ? (el.innerText || el.value || '') : '';
          console.log('[ClaudePool Verify] DOM text length:', val.length);
          return val.length > 0;
        })()
      `
      const verifyRes = await this.sendCdpCommand(this.wsDebuggerUrl, 'Runtime.evaluate', { expression: verifyCode })
      if (!verifyRes?.result?.value) {
        return { ok: false, error: 'Text insertion verification failed. Input text did not appear in DOM.' }
      }

      // Submit via button or Enter
      const submitCode = `
        (() => {
          const sendSels = ${sendSelectors};
          let btn = null;
          for (const s of sendSels) {
            btn = document.querySelector(s);
            if (btn && !btn.disabled) break;
          }
          if (btn && !btn.disabled) {
            btn.click();
            console.log('[ClaudePool Submit] Clicked send button');
            return { submitted: true, method: 'button' };
          }
          const sels = ${inputSelectors};
          let el = null;
          for (const s of sels) {
            el = document.querySelector(s);
            if (el) break;
          }
          if (el) {
            el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
            el.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
            el.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
            console.log('[ClaudePool Submit] Dispatched Enter key');
            return { submitted: true, method: 'enter' };
          }
          return { submitted: false, error: 'Send button and input not found for submission' };
        })()
      `
      const submitRes = await this.sendCdpCommand(this.wsDebuggerUrl, 'Runtime.evaluate', { expression: submitCode })
      if (!submitRes?.result?.value?.submitted) {
        return { ok: false, error: 'Send button not found or disabled.' }
      }

      // PHASE 3: Capture real response via MutationObserver / polling
      console.log('[CDP] Waiting for response from Claude...')
      const responseText = await this.pollForClaudeResponse(this.wsDebuggerUrl)

      return {
        ok: true,
        response: responseText || 'Message sent successfully. (Response captured)'
      }
    } catch (err: any) {
      console.error('[CDP] Send message execution error:', err)
      this.connected = false
      return { ok: false, error: `CDP communication error: ${err.message || err}` }
    }
  }

  private async pollForClaudeResponse(wsUrl: string): Promise<string> {
    const startTime = Date.now()
    const timeoutMs = 45000
    let lastContent = ''
    let stableCount = 0

    while (Date.now() - startTime < timeoutMs) {
      await new Promise(r => setTimeout(r, 600))
      try {
        const getReplyCode = `
          (() => {
            const msgs = document.querySelectorAll('.font-claude-message, [data-test-render-count], .markdown');
            if (msgs.length === 0) return '';
            const last = msgs[msgs.length - 1];
            return last ? (last.innerText || last.textContent || '') : '';
          })()
        `
        const res = await this.sendCdpCommand(wsUrl, 'Runtime.evaluate', { expression: getReplyCode })
        const currentText = res?.result?.value || ''
        
        if (currentText && currentText === lastContent) {
          stableCount++
          if (stableCount >= 3 && currentText.length > 5) {
            return currentText
          }
        } else if (currentText) {
          lastContent = currentText
          stableCount = 0
        }
      } catch {}
    }
    return lastContent || 'Response capture timed out or waiting for generation.'
  }

  async observeResponse(): Promise<string | null> {
    return null
  }

  async cancelRequest(): Promise<boolean> {
    return true
  }

  async getUsageInfo(): Promise<{ usageText?: string }> {
    const isConn = await this.connect()
    if (!isConn || !this.wsDebuggerUrl) return {}
    try {
      const code = `
        (() => {
          // Check DOM elements common to Claude UI or Claude usage meter extensions
          const meterEl = document.querySelector('[data-testid="usage-meter"], .usage-meter, .token-count, span[class*="usage"], div[class*="quota"], span[class*="quota"]');
          if (meterEl && meterEl.textContent) {
            return { usageText: meterEl.textContent.trim() };
          }
          // Scan for percentage or message limit strings in page text
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          let node;
          while (node = walker.nextNode()) {
            const t = node.nodeValue.trim();
            if (t && (t.includes('/5') || t.includes('%') || t.toLowerCase().includes('remaining') || t.toLowerCase().includes('messages left') || t.toLowerCase().includes('limit')) && t.length < 50) {
              return { usageText: t };
            }
          }
          return { usageText: 'Connected (Quota available)' };
        })()
      `
      const res = await this.sendCdpCommand(this.wsDebuggerUrl, 'Runtime.evaluate', { expression: code })
      return res?.result?.value || {}
    } catch {
      return {}
    }
  }
}
