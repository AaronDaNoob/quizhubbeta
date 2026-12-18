import http from 'node:http'
import fsSync from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { spawn } from 'node:child_process'

const DEFAULT_ALLOWED_ORIGINS = ['https://claude.ai']

export function getAllowedOrigins(): string[] {
  const env = process.env.CLAUDEPOOL_ALLOWED_ORIGINS
  if (env) {
    return env.split(',').map(s => s.trim()).filter(Boolean)
  }
  return DEFAULT_ALLOWED_ORIGINS
}

export function isAcceptableTabUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false
  if (url.includes('isolated-segment')) return false
  if (url.startsWith('devtools://') || url.startsWith('chrome-extension://') || url.startsWith('about:')) return false
  const origins = getAllowedOrigins()
  return origins.some(origin => url.startsWith(origin))
}

export interface TabInfo {
  id: string
  url?: string
  title?: string
  type?: string
  webSocketDebuggerUrl?: string
}

export async function listTabs(port: number): Promise<TabInfo[]> {
  return new Promise((resolve) => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 800)

    const req = http.get({
      hostname: '127.0.0.1',
      port,
      path: '/json',
      signal: controller.signal
    }, res => {
      clearTimeout(timeout)
      let body = ''
      res.setEncoding('utf8')
      res.on('data', chunk => { body += chunk })
      res.on('end', () => {
        try {
          const arr = JSON.parse(body)
          if (!Array.isArray(arr)) {
            resolve([])
            return
          }
          const filtered: TabInfo[] = arr
            .filter((t: any) => t && t.type === 'page' && typeof t.url === 'string' && isAcceptableTabUrl(t.url))
            .map((t: any) => ({
              id: t.id,
              url: t.url,
              title: t.title,
              type: t.type,
              webSocketDebuggerUrl: t.webSocketDebuggerUrl
            }))
          resolve(filtered)
        } catch {
          resolve([])
        }
      })
    })

    req.on('error', () => {
      clearTimeout(timeout)
      resolve([])
    })
  })
}

export async function discoverTabs(): Promise<Array<{ port: number; tabs: Array<{ id: string; url?: string; title?: string; type?: string }> }>> {
  const ports = [9222, 9223, 9224, 9225, 9226, 9227, 9228, 9229, 9230]
  const results = await Promise.all(ports.map(async port => {
    const tabs = await listTabs(port)
    const publicTabs = tabs.map(({ webSocketDebuggerUrl, ...rest }) => rest)
    return { port, tabs: publicTabs }
  }))
  return results.filter(r => r.tabs.length > 0)
}

export function findBrowser(): string | null {
  if (process.env.CHROME_PATH && fsSync.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH
  }

  const candidates: string[] = []
  const pf = process.env.PROGRAMFILES || 'C:\\Program Files'
  const pf86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)'
  const localApp = process.env.LOCALAPPDATA || ''

  if (process.platform === 'win32') {
    candidates.push(
      path.join(pf, 'Google\\Chrome\\Application\\chrome.exe'),
      path.join(pf86, 'Google\\Chrome\\Application\\chrome.exe'),
      path.join(localApp, 'Google\\Chrome\\Application\\chrome.exe'),
      path.join(pf, 'Microsoft\\Edge\\Application\\msedge.exe'),
      path.join(pf86, 'Microsoft\\Edge\\Application\\msedge.exe')
    )
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium'
    )
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/usr/bin/microsoft-edge'
    )
  }

  for (const c of candidates) {
    if (c && fsSync.existsSync(c)) {
      return c
    }
  }
  return null
}

export async function openLogin(userDataDir: string, profileId = 'default'): Promise<boolean> {
  const browserPath = findBrowser()
  console.log('[openLogin] browserPath:', browserPath)
  if (!browserPath) return false

  const profilesJsonPath = path.join(userDataDir, 'profiles.json')
  let map: Record<string, number> = {}
  try {
    if (fsSync.existsSync(profilesJsonPath)) {
      map = JSON.parse(await fs.readFile(profilesJsonPath, 'utf8'))
    }
  } catch {}

  const isPortInUse = async (candidate: number) => new Promise<boolean>(resolve => {
    const req = http.get({ hostname: '127.0.0.1', port: candidate, path: '/json/version', timeout: 500 }, response => {
      response.resume()
      response.on('end', () => resolve(true))
    })
    req.on('error', () => resolve(false))
    req.on('timeout', () => { req.destroy(); resolve(false) })
  })
  let port: number | undefined = map[profileId]
  if (port) {
    const existingTabs = await listTabs(port)
    if (existingTabs.some(tab => tab.url?.startsWith('https://claude.ai/'))) return true
    if (await isPortInUse(port)) port = undefined
  }
  if (!port) {
    for (let candidate = 9222; candidate <= 9300; candidate += 1) {
      if (!(await isPortInUse(candidate))) { port = candidate; break }
    }
  }
  if (!port) {
    port = 9251
    while (await isPortInUse(port) && port < 9300) port += 1
  }
  if (await isPortInUse(port)) return false
  map[profileId] = port
  await fs.mkdir(userDataDir, { recursive: true })
  await fs.writeFile(profilesJsonPath, JSON.stringify(map, null, 2), 'utf8')

  /* Note: Chrome ignores --remote-debugging-port on the default profile,
     which is why a dedicated --user-data-dir is mandatory. */
  const profileDir = path.join(userDataDir, 'profiles', profileId)
  await fs.mkdir(profileDir, { recursive: true })

  const args = [
    `--remote-debugging-port=${port}`,
    '--remote-allow-origins=http://127.0.0.1',
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--new-window',
    'https://claude.ai/login'
  ]

  try {
    console.log('[openLogin] launching browser on port', port, 'profile', profileId)
    const child = spawn(browserPath, args, { detached: true, stdio: 'ignore', windowsHide: false, shell: false })
    let spawnError: Error | null = null
    let spawned = false
    child.once('spawn', () => { spawned = true; console.log('[openLogin] Chrome process spawned', child.pid) })
    child.once('error', error => { spawnError = error; console.error('[openLogin] spawn error', error) })
    child.unref()
    await new Promise(resolve => setTimeout(resolve, 500))
    if (spawnError || !spawned) return false

    // Poll for a claude.ai tab every 500 ms for up to 12 s
    const start = Date.now()
    while (Date.now() - start < 12000) {
      await new Promise(r => setTimeout(r, 500))
      const tabs = await listTabs(port)
      if (tabs.some(tab => tab.url?.startsWith('https://claude.ai/'))) return true
    }
    return await isPortInUse(port)
  } catch {
    return false
  }
}

export async function focusTab(port: number, tabId: string, url?: string): Promise<boolean> {
  // Try activate via HTTP endpoint
  try {
    await new Promise((resolve, reject) => {
      const req = http.get({ hostname: '127.0.0.1', port, path: `/json/activate/${encodeURIComponent(tabId)}` }, res => {
        res.on('data', () => {})
        res.on('end', () => resolve(true))
      })
      req.on('error', reject)
      req.setTimeout(1000, () => { req.destroy(); reject() })
    })
    return true
  } catch {}

  if (url) {
    // Fallback open external or navigate
    return false
  }
  return false
}
