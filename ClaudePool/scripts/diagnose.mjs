import fs from 'node:fs'

const ports = [9222, 9223, 9224, 9225, 9226, 9227, 9228, 9229, 9230]
const allowed = (process.env.CLAUDEPOOL_ALLOWED_ORIGINS || 'https://claude.ai').split(',').map(value => value.trim()).filter(Boolean)
const acceptable = target => target?.type === 'page' && typeof target.url === 'string' && allowed.some(origin => target.url.startsWith(origin)) && !target.url.includes('isolated-segment') && !/^(devtools|chrome-extension|about):/i.test(target.url)

console.log('=== ClaudePool diagnostics ===')
console.log(`Allowed origins: ${allowed.join(', ')}`)
let found = false
for (const port of ports) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/json`, { signal: AbortSignal.timeout(1000) })
    const targets = await response.json()
    for (const target of targets) {
      console.log(`port=${port} id=${target.id} type=${target.type} url=${target.url || ''}`)
    }
    const pages = targets.filter(acceptable)
    if (pages.length) {
      found = true
      console.log(`PASS port ${port}: ${pages.length} acceptable page target(s)`)
    }
  } catch {
    console.log(`port=${port} unavailable`)
  }
}
if (!found) {
  console.log('No acceptable Claude page targets found.')
  process.exitCode = 1
}
