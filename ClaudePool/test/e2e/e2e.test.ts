import http from 'node:http'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { openLogin, listTabs, findBrowser } from '../../electron/bridge/chrome.js'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

describe('E2E Mock Claude', () => {
  let server: http.Server
  let mockPort = 0
  let tmpDir: string

  beforeAll(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'claudepool-e2e-'))
    server = http.createServer((req, res) => {
      if (req.url === '/json' || req.url === '/json/list') {
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify([
          {
            id: 'mock-tab-1',
            type: 'page',
            url: `http://127.0.0.1:${mockPort}/mock-claude`,
            title: 'Mock Claude',
            webSocketDebuggerUrl: `ws://127.0.0.1:${mockPort}/devtools/mock`
          },
          {
            id: 'mock-tab-iframe',
            type: 'iframe',
            url: `http://127.0.0.1:${mockPort}/isolated-segment.html`,
            title: 'Iframe',
            webSocketDebuggerUrl: `ws://127.0.0.1:${mockPort}/devtools/iframe`
          }
        ]))
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' })
        res.end(`<!DOCTYPE html><html><body><div class="ProseMirror" contenteditable="true" role="textbox"></div><button aria-label="Send message">Send</button><div class="font-claude-response">Hello from mock</div></body></html>`)
      }
    })

    await new Promise<void>(resolve => {
      server.listen(0, '127.0.0.1', () => {
        mockPort = (server.address() as any).port
        resolve()
      })
    })
  })

  afterAll(async () => {
    server.close()
    try { await fs.rm(tmpDir, { recursive: true, force: true }) } catch {}
  })

  it('discovery excludes iframe targets and accepts allowed origins', async () => {
    process.env.CLAUDEPOOL_ALLOWED_ORIGINS = `http://127.0.0.1:${mockPort}`
    const tabs = await listTabs(mockPort)
    expect(tabs.length).toBe(1)
    expect(tabs[0].id).toBe('mock-tab-1')
    delete process.env.CLAUDEPOOL_ALLOWED_ORIGINS
  })
})
