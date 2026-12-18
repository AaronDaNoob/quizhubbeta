import fsSync from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'

export interface SelectorConfig {
  input: string[]
  send: string[]
  stop: string[]
  userMessages: string[]
  assistantMessages: string[]
  chatRegion: string[]
  errorBanners: string[]
}

export const DEFAULT_SELECTORS: SelectorConfig = {
  input: ['div[contenteditable="true"][role="textbox"]', 'div.ProseMirror[contenteditable="true"]', 'fieldset div[contenteditable="true"]', '[contenteditable="true"]', 'textarea'],
  send: ['button[aria-label="Send message"]', 'button[aria-label^="Send"]', 'button[type="submit"]', 'button[data-testid="send-button"]'],
  stop: ['button[aria-label="Stop response"]', 'button[aria-label^="Stop"]', '[data-testid="stop-button"]'],
  userMessages: ['[data-testid="user-message"]'],
  assistantMessages: ['.font-claude-response', '.font-claude-message', '[data-is-streaming]', '.markdown', '.prose'],
  chatRegion: ['main', '[role="main"]', 'fieldset', 'form'],
  errorBanners: ['[role="alert"]', '[aria-live="assertive"]', '[data-testid*="error"]', '[data-testid*="limit"]']
}

export const BANNER_PATTERNS = {
  limit: [/reached your (?:message|usage) limit/i, /usage limit/i, /message limit/i, /resets? (?:at|in)\s+\S+/i],
  transient: [/something went wrong/i, /claude is overloaded/i, /try again later/i]
}

export async function getSelectors(userDataDir?: string): Promise<SelectorConfig> {
  if (!userDataDir) return DEFAULT_SELECTORS
  try {
    const raw = await fs.readFile(path.join(userDataDir, 'selectors.override.json'), 'utf8')
    const custom = JSON.parse(raw)
    return { ...DEFAULT_SELECTORS, ...custom }
  } catch { return DEFAULT_SELECTORS }
}

export function isVisibleBannerScript(patterns: string[], selectors: string[], baseline: string[] = []): string {
  return `(() => {
    const patterns = ${JSON.stringify(patterns)}.map(source => new RegExp(source, 'i'));
    const selectors = ${JSON.stringify(selectors)};
    const baseline = new Set(${JSON.stringify(baseline)});
    const visible = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && s.display !== 'none' && s.visibility !== 'hidden' && el.getAttribute('aria-hidden') !== 'true'; };
    for (const selector of selectors) for (const el of document.querySelectorAll(selector)) {
      if (!visible(el)) continue;
      const text = (el.innerText || '').trim();
      if (!text || baseline.has(text)) continue;
      if (patterns.some(pattern => pattern.test(text))) { const r = el.getBoundingClientRect(); return { text, selector, outerHTML: el.outerHTML.slice(0, 2000), rect: { x:r.x, y:r.y, width:r.width, height:r.height } }; }
    }
    return null;
  })()`
}
