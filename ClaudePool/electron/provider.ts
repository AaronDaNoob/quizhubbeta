import https from 'node:https'
import crypto from 'node:crypto'

export type ProviderAttachment = { name: string; type: string; data: string }
export type ProviderMessage = { role: 'user' | 'assistant'; content: string | Array<{ type: string; text?: string; source?: { type: string; media_type: string; data: string } }> }

const key = crypto.scryptSync(process.env.CLAUDEPOOL_KEY || 'local-claudepool-key', 'claudepool-salt', 32)
const stored = new Map<string, string>()

export function setProviderKey(provider: string, value: string): void {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
  const encrypted = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()])
  stored.set(provider, `${iv.toString('base64')}.${cipher.getAuthTag().toString('base64')}.${encrypted.toString('base64')}`)
}

function getProviderKey(provider: string): string | null {
  const value = stored.get(provider)
  if (!value) return null
  const [ivText, tagText, dataText] = value.split('.')
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivText, 'base64'))
  decipher.setAuthTag(Buffer.from(tagText, 'base64'))
  return Buffer.concat([decipher.update(Buffer.from(dataText, 'base64')), decipher.final()]).toString('utf8')
}

export async function sendAnthropic(apiKey: string, model: string, messages: ProviderMessage[], onChunk?: (text: string) => void): Promise<{ ok: boolean; response?: string; error?: string }> {
  return new Promise(resolve => {
    const body = JSON.stringify({ model, max_tokens: 4096, stream: Boolean(onChunk), messages })
    const request = https.request({ hostname: 'api.anthropic.com', path: '/v1/messages', method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'content-length': Buffer.byteLength(body) } }, response => {
      let raw = ''
      response.setEncoding('utf8')
      response.on('data', chunk => { raw += chunk; if (onChunk) for (const line of raw.split('\n').splice(0, -1)) { if (line.startsWith('data: ')) { try { const data = JSON.parse(line.slice(6)); const text = data.delta?.text || ''; if (text) onChunk(text) } catch {} } } })
      response.on('end', () => { try { const parsed = JSON.parse(raw); resolve(response.statusCode && response.statusCode >= 400 ? { ok: false, error: parsed.error?.message || 'Provider error' } : { ok: true, response: parsed.content?.map((part: any) => part.text || '').join('') }) } catch { resolve({ ok: false, error: 'Invalid provider response' }) } })
    })
    request.on('error', error => resolve({ ok: false, error: error.message }))
    request.write(body); request.end()
  })
}
