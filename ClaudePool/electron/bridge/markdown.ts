import { JSDOM } from 'jsdom'

export function domToMarkdown(htmlOrNode: string | any): string {
  let doc: Document
  if (typeof htmlOrNode === 'string') {
    const dom = new JSDOM(htmlOrNode)
    doc = dom.window.document
  } else {
    doc = htmlOrNode.ownerDocument || htmlOrNode
  }

  const root = typeof htmlOrNode === 'string' ? doc.body : htmlOrNode

  const clone = root.cloneNode(true) as HTMLElement
  const unwanted = clone.querySelectorAll('button, svg, nav, header, footer, [aria-label*="Copy"], [aria-label*="Retry"], .feedback-buttons')
  for (const el of unwanted) {
    el.remove()
  }

  function walk(node: any): string {
    if (node.nodeType === 3) { // TEXT_NODE
      return node.nodeValue || ''
    }
    if (node.nodeType !== 1) { // ELEMENT_NODE
      return ''
    }

    const el = node as HTMLElement
    const tag = el.tagName.toLowerCase()
    let inner = Array.from(el.childNodes).map(walk).join('')

    if (tag === 'p' || tag === 'div') {
      return inner.trim() ? `${inner}\n\n` : ''
    }
    if (tag === 'br') {
      return '\n'
    }
    if (tag === 'h1') return `# ${inner.trim()}\n\n`
    if (tag === 'h2') return `## ${inner.trim()}\n\n`
    if (tag === 'h3') return `### ${inner.trim()}\n\n`
    if (tag === 'strong' || tag === 'b') {
      return `**${inner}**`
    }
    if (tag === 'em' || tag === 'i') {
      return `*${inner}*`
    }
    if (tag === 'code') {
      if (el.parentElement && el.parentElement.tagName.toLowerCase() === 'pre') {
        return inner
      }
      return `\`${inner}\``
    }
    if (tag === 'pre') {
      const codeEl = el.querySelector('code')
      const codeText = codeEl ? codeEl.textContent || '' : el.textContent || ''
      const lang = codeEl?.className?.match(/language-(\w+)/)?.[1] || ''
      return `\n\`\`\`${lang}\n${codeText.trim()}\n\`\`\`\n\n`
    }
    if (tag === 'a') {
      const href = el.getAttribute('href') || ''
      return `[${inner}](${href})`
    }
    if (tag === 'ul') {
      return `${Array.from(el.children).map((li: any) => `- ${walk(li).trim()}`).join('\n')}\n\n`
    }
    if (tag === 'ol') {
      let idx = 1
      return `${Array.from(el.children).map((li: any) => `${idx++}. ${walk(li).trim()}`).join('\n')}\n\n`
    }
    if (tag === 'li') {
      return inner
    }
    if (tag === 'blockquote') {
      return `${inner.split('\n').map(line => `> ${line}`).join('\n')}\n\n`
    }
    if (tag === 'hr') {
      return `---\n\n`
    }
    if (tag === 'table') {
      const rows = Array.from(el.querySelectorAll('tr'))
      if (rows.length === 0) return ''
      let out = ''
      rows.forEach((r, i) => {
        const cells = Array.from(r.querySelectorAll('th, td'))
        out += `| ${cells.map(c => walk(c).trim()).join(' | ')} |\n`
        if (i === 0) {
          out += `| ${cells.map(() => '---').join(' | ')} |\n`
        }
      })
      return `${out}\n`
    }

    return inner
  }

  const result = walk(clone)
  return result.replace(/\n{3,}/g, '\n\n').trim()
}
