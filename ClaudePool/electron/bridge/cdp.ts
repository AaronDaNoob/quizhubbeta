import WebSocket from 'ws'
import { listTabs, TabInfo } from './chrome.js'

export interface EvaluateOptions {
  awaitPromise?: boolean
  returnByValue?: boolean
}

export class CdpSession {
  private ws: WebSocket | null = null
  private msgId = 1
  private pending = new Map<number, { resolve: (val: any) => void; reject: (err: Error) => void }>()
  private listeners = new Map<string, Array<(params: any) => void>>()
  private lastUsed = Date.now()

  constructor(private wsUrl: string) {}

  async connect(): Promise<void> {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.lastUsed = Date.now()
      return
    }
    return new Promise((resolve, reject) => {
      // NO Origin header specified
      this.ws = new WebSocket(this.wsUrl)

      this.ws.on('open', () => {
        this.lastUsed = Date.now()
        resolve()
      })

      this.ws.on('message', (data) => {
        try {
          const msg = JSON.parse(data.toString())
          if (msg.id && this.pending.has(msg.id)) {
            const { resolve, reject } = this.pending.get(msg.id)!
            this.pending.delete(msg.id)
            if (msg.error) {
              reject(new Error(msg.error.message || JSON.stringify(msg.error)))
            } else {
              resolve(msg.result)
            }
          } else if (msg.method) {
            const subs = this.listeners.get(msg.method)
            if (subs) {
              for (const sub of subs) {
                try { sub(msg.params) } catch {}
              }
            }
          }
        } catch {}
      })

      this.ws.on('error', (err) => {
        reject(err)
      })

      this.ws.on('close', () => {
        for (const [id, { reject }] of this.pending.entries()) {
          reject(new Error('CDP connection closed'))
        }
        this.pending.clear()
      })
    })
  }

  send(method: string, params: any = {}, timeoutMs = 10000): Promise<any> {
    this.lastUsed = Date.now()
    return new Promise((resolve, reject) => {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
        return reject(new Error('CDP socket not open'))
      }
      const id = this.msgId++
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id)
          reject(new Error(`CDP command timeout: ${method}`))
        }
      }, timeoutMs)

      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer)
          resolve(val)
        },
        reject: (err) => {
          clearTimeout(timer)
          reject(err)
        }
      })

      try {
        this.ws.send(JSON.stringify({ id, method, params }))
      } catch (err) {
        this.pending.delete(id)
        clearTimeout(timer)
        reject(err)
      }
    })
  }

  async evaluate(expression: string, options: EvaluateOptions = {}): Promise<any> {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: options.awaitPromise ?? true,
      returnByValue: options.returnByValue ?? true
    })
    if (res && res.exceptionDetails) {
      const desc = res.exceptionDetails.exception?.description || res.exceptionDetails.text || 'Unknown evaluation error'
      throw new Error(`Evaluation error: ${desc}`)
    }
    return res?.result?.value
  }

  close(): void {
    if (this.ws) {
      try { this.ws.close() } catch {}
      this.ws = null
    }
  }

  isIdle(): boolean {
    return Date.now() - this.lastUsed > 30000
  }
}

// Connection pool cache
const sessionPool = new Map<string, CdpSession>()

export async function withSession<T>(
  userDataDir: string,
  port: number,
  tabId: string,
  fn: (session: CdpSession, activeTabId: string) => Promise<T>
): Promise<T> {
  const tabs = await listTabs(port)
  let target = tabs.find(t => t.id === tabId)
  let usedTabId = tabId

  if (!target && tabs.length > 0) {
    // Fall back to another acceptable page tab on the same port
    target = tabs[0]
    usedTabId = target.id
  }

  if (!target || !target.webSocketDebuggerUrl) {
    throw new Error('Tab not found. Re-link the Claude tab.')
  }

  const poolKey = `${port}:${usedTabId}`
  let session = sessionPool.get(poolKey)
  if (!session || session.isIdle()) {
    if (session) {
      session.close()
      sessionPool.delete(poolKey)
    }
    session = new CdpSession(target.webSocketDebuggerUrl)
    await session.connect()
    sessionPool.set(poolKey, session)
  } else {
    try {
      await session.connect()
    } catch {
      session = new CdpSession(target.webSocketDebuggerUrl)
      await session.connect()
      sessionPool.set(poolKey, session)
    }
  }

  try {
    return await fn(session, usedTabId)
  } catch (err) {
    // If socket failed, clear pool and retry once
    session.close()
    sessionPool.delete(poolKey)
    throw err
  }
}
