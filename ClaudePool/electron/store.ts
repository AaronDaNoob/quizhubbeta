import fs from 'node:fs/promises'
import fsSync from 'node:fs'
import path from 'node:path'

export interface StoreInstance {
  load(): Promise<any | null>
  save(state: any): Promise<boolean>
  flush(): Promise<void>
}

export function createStore(userDataDir: string): StoreInstance {
  const stateFilePath = path.join(userDataDir, 'state.json')
  let saveTimer: NodeJS.Timeout | null = null
  let pendingState: any = null
  let isSaving = false

  async function load(): Promise<any | null> {
    try {
      if (!fsSync.existsSync(stateFilePath)) {
        return null
      }
      const raw = await fs.readFile(stateFilePath, 'utf8')
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object' && 'state' in parsed) {
        return parsed.state
      }
      return parsed
    } catch (err) {
      // Corrupt file recovery
      try {
        if (fsSync.existsSync(stateFilePath)) {
          const corruptPath = path.join(userDataDir, `state.corrupt-${Date.now()}.json`)
          await fs.rename(stateFilePath, corruptPath)
        }
      } catch {
        // ignore recovery rename error
      }
      return null
    }
  }

  async function writeNow(stateToSave: any): Promise<boolean> {
    if (isSaving) {
      pendingState = stateToSave
      return true
    }
    isSaving = true
    try {
      await fs.mkdir(userDataDir, { recursive: true })
      const tmpPath = `${stateFilePath}.${process.pid}.${Date.now()}.tmp`
      const envelope = { version: 1, state: stateToSave }
      await fs.writeFile(tmpPath, JSON.stringify(envelope, null, 2), 'utf8')
      await fs.rename(tmpPath, stateFilePath)
      isSaving = false
      if (pendingState !== null) {
        const next = pendingState
        pendingState = null
        return await writeNow(next)
      }
      return true
    } catch {
      isSaving = false
      return false
    }
  }

  async function save(state: any): Promise<boolean> {
    pendingState = state
    return new Promise((resolve) => {
      if (saveTimer) clearTimeout(saveTimer)
      saveTimer = setTimeout(async () => {
        const s = pendingState
        pendingState = null
        const ok = await writeNow(s)
        resolve(ok)
      }, 400)
    })
  }

  async function flush(): Promise<void> {
    if (saveTimer) {
      clearTimeout(saveTimer)
      saveTimer = null
    }
    if (pendingState !== null) {
      const s = pendingState
      pendingState = null
      await writeNow(s)
    }
  }

  return { load, save, flush }
}
