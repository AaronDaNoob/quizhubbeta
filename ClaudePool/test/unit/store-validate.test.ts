import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { validatePort, validateId, validateText, validateProfileId, validateState } from '../../electron/ipc-validate.js'
import { createStore } from '../../electron/store.js'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

describe('IPC Validation', () => {
  it('validates ports', () => {
    expect(validatePort(9222)).toBe(9222)
    expect(() => validatePort(80)).toThrow()
    expect(() => validatePort('9222')).toThrow()
  })

  it('validates IDs', () => {
    expect(validateId('tab-123_ABC')).toBe('tab-123_ABC')
    expect(() => validateId('bad id!')).toThrow()
  })

  it('validates text', () => {
    expect(validateText('Hello world')).toBe('Hello world')
    expect(() => validateText('')).toThrow()
    expect(() => validateText('   ')).toThrow()
  })

  it('validates profileIds', () => {
    expect(validateProfileId('work-profile')).toBe('work-profile')
    expect(() => validateProfileId('bad/profile')).toThrow()
  })

  it('validates state', () => {
    expect(validateState({ a: 1 })).toEqual({ a: 1 })
    expect(() => validateState(null)).toThrow()
  })
})

describe('Store', () => {
  let tmpDir: string

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'claudepool-test-'))
  })

  afterEach(async () => {
    try { await fs.rm(tmpDir, { recursive: true, force: true }) } catch {}
  })

  it('round trips state', async () => {
    const store = createStore(tmpDir)
    expect(await store.load()).toBeNull()
    await store.save({ test: true })
    await store.flush()
    const loaded = await store.load()
    expect(loaded).toEqual({ test: true })
  })

  it('recovers from corrupt state file', async () => {
    const stateFile = path.join(tmpDir, 'state.json')
    await fs.writeFile(stateFile, 'INVALID JSON{{{', 'utf8')
    const store = createStore(tmpDir)
    const loaded = await store.load()
    expect(loaded).toBeNull()
    const files = await fs.readdir(tmpDir)
    expect(files.some(f => f.includes('corrupt'))).toBe(true)
  })
})
