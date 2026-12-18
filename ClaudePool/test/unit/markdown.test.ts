import { describe, it, expect } from 'vitest'
import { domToMarkdown } from '../../electron/bridge/markdown.js'
import { JSDOM } from 'jsdom'

describe('Markdown Walker', () => {
  it('converts paragraphs, bold, and code blocks correctly', () => {
    const dom = new JSDOM(`<div><p>Hello <strong>world</strong></p><pre><code class="language-js">console.log(1)</code></pre></div>`)
    const md = domToMarkdown(dom.window.document.body)
    expect(md).toContain('Hello **world**')
    expect(md).toContain('```js\nconsole.log(1)\n```')
  })

  it('strips unwanted UI chrome', () => {
    const dom = new JSDOM(`<div><p>Content</p><button aria-label="Copy">Copy</button><svg><path/></svg></div>`)
    const md = domToMarkdown(dom.window.document.body)
    expect(md).toBe('Content')
    expect(md).not.toContain('Copy')
  })
})
