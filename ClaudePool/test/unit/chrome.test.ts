import { describe, it, expect } from 'vitest'
import { isAcceptableTabUrl } from '../../electron/bridge/chrome.js'

describe('Chrome Bridge Filtering', () => {
  it('accepts valid claude.ai page urls', () => {
    expect(isAcceptableTabUrl('https://claude.ai/chat/123')).toBe(true)
  })

  it('rejects iframes like isolated-segment', () => {
    expect(isAcceptableTabUrl('https://a.claude.ai/isolated-segment.html?v=123')).toBe(false)
  })

  it('rejects chrome-extension and devtools', () => {
    expect(isAcceptableTabUrl('chrome-extension://abc/index.html')).toBe(false)
    expect(isAcceptableTabUrl('devtools://devtools/bundled/inspector.html')).toBe(false)
    expect(isAcceptableTabUrl('about:blank')).toBe(false)
  })
})
