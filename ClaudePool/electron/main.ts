const { app, BrowserWindow, Menu, Tray, nativeImage, globalShortcut, ipcMain, shell, dialog } = require('electron') as typeof import('electron')
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createStore, StoreInstance } from './store.js'
import { discoverTabs, openLogin, focusTab, findBrowser, listTabs } from './bridge/chrome.js'
import { sendMessage, stopGeneration, newChat, insertDraft, pingTab, getUsageInfo } from './bridge/send.js'
import { validatePort, validateId, validateText, validateProfileId, validateState } from './ipc-validate.js'
import { sendAnthropic } from './provider.js'

const dirname = typeof __dirname !== 'undefined' ? __dirname : ''

let win: InstanceType<typeof BrowserWindow> | null = null
let tray: InstanceType<typeof Tray> | null = null
let isQuitting = false
let store: StoreInstance | null = null

const allowedPorts = new Set([9222, 9223, 9224, 9225, 9226, 9227, 9228, 9229, 9230])

function isTrustedSender(event: Electron.IpcMainInvokeEvent): boolean {
  try {
    const frameUrl = event.senderFrame?.url || ''
    return frameUrl.startsWith('file://') || frameUrl.startsWith('http://127.0.0.1:5173') || frameUrl.startsWith('http://localhost:5173')
  } catch {
    return false
  }
}

function createWindow() {
  const userDataDir = app.getPath('userData')
  const boundsFile = path.join(userDataDir, 'window-bounds.json')
  let bounds = { width: 1280, height: 820 }
  try {
    if (fs.existsSync(boundsFile)) {
      const b = JSON.parse(fs.readFileSync(boundsFile, 'utf8'))
      if (b && typeof b.width === 'number' && typeof b.height === 'number') {
        bounds = b
      }
    }
  } catch {}

  win = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#262624',
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(dirname, 'preload.cjs')
    }
  })

  win.webContents.setWindowOpenHandler(({ url }: { url: string }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url)
    }
    return { action: 'deny' }
  })

  win.webContents.on('will-navigate', (event: Electron.Event, navigationUrl: string) => {
    const parsed = new URL(navigationUrl)
    if (parsed.protocol !== 'file:' && !navigationUrl.includes('127.0.0.1:5173')) {
      event.preventDefault()
      shell.openExternal(navigationUrl)
    }
  })

  win.once('ready-to-show', () => {
    console.log('[ClaudePool] Window ready; showing application.')
    win?.show()
    win?.focus()
  })
  win.webContents.on('render-process-gone', (_event: Electron.Event, details: Electron.RenderProcessGoneDetails) => {
    console.error('[ClaudePool] Renderer process exited:', details)
  })

  const startUrl = process.env.VITE_DEV_SERVER_URL || process.env.ELECTRON_START_URL
  if (startUrl) {
    win.loadURL(startUrl)
  } else {
    win.loadFile(path.join(dirname, '../dist-web/index.html'))
  }

  win.on('close', (event: Electron.Event) => {
    if (!isQuitting) {
      try {
        const b = win?.getBounds()
        if (b) fs.writeFileSync(boundsFile, JSON.stringify(b), 'utf8')
      } catch {}

      // Check prefs for tray behavior
      // For now default to hide if tray is enabled
      event.preventDefault()
      win?.hide()
    }
  })
}

app.whenReady().then(async () => {
  const userDataDir = app.getPath('userData')
  store = createStore(userDataDir)

  createWindow()

  // Tray setup
  try {
    const trayIcon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAH0lEQVR42mNkYGD4z0AEYBxVSFUBYqgKQ0QGgHAAABQABJzQqNwAAAABJRU5ErkJggg==')
    tray = new Tray(trayIcon)
    tray.setToolTip('ClaudePool')
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: 'Show ClaudePool', click: () => win?.show() },
      { type: 'separator' },
      { label: 'Quit', click: () => { isQuitting = true; app.quit() } }
    ]))
    tray.on('double-click', () => win?.show())
  } catch {}

  // Global shortcut
  try {
    globalShortcut.register('Control+Shift+P', () => {
      if (win?.isVisible()) win.hide()
      else win?.show()
    })
  } catch {}

  // IPC Handlers with prefix "cp:" and backward-compatible aliases
  ipcMain.handle('cp:open-login', async (event, opts) => {
    if (!isTrustedSender(event)) return false
    const profileId = opts?.profileId ? validateProfileId(opts.profileId) : 'default'
    return await openLogin(userDataDir, profileId)
  })
  ipcMain.handle('bridge:open-login', async (event, opts) => {
    if (!isTrustedSender(event)) return false
    const profileId = opts?.profileId ? validateProfileId(opts.profileId) : 'default'
    return await openLogin(userDataDir, profileId)
  })

  ipcMain.handle('cp:discover-tabs', async event => {
    if (!isTrustedSender(event)) return []
    return await discoverTabs()
  })
  ipcMain.handle('bridge:discover-tabs', async event => {
    if (!isTrustedSender(event)) return []
    return await discoverTabs()
  })

  ipcMain.handle('cp:load-state', async event => {
    if (!isTrustedSender(event)) return null
    return await store?.load()
  })
  ipcMain.handle('state:load', async event => {
    if (!isTrustedSender(event)) return null
    return await store?.load()
  })

  ipcMain.handle('cp:save-state', async (event, state) => {
    if (!isTrustedSender(event)) return false
    const valid = validateState(state)
    return await store?.save(valid)
  })
  ipcMain.handle('state:save', async (event, state) => {
    if (!isTrustedSender(event)) return false
    const valid = validateState(state)
    return await store?.save(valid)
  })

  ipcMain.handle('cp:get-usage', async (event, payload) => {
    if (!isTrustedSender(event)) return {}
    const port = validatePort(payload?.port)
    const id = validateId(payload?.id)
    return await getUsageInfo(userDataDir, port, id)
  })
  ipcMain.handle('bridge:get-usage', async (event, payload) => {
    if (!isTrustedSender(event)) return {}
    const port = validatePort(payload?.port)
    const id = validateId(payload?.id)
    return await getUsageInfo(userDataDir, port, id)
  })

  ipcMain.handle('cp:focus-tab', async (event, tab) => {
    if (!isTrustedSender(event)) return false
    const port = validatePort(tab?.port)
    const id = validateId(tab?.id)
    return await focusTab(port, id, tab?.url)
  })
  ipcMain.handle('bridge:focus-tab', async (event, tab) => {
    if (!isTrustedSender(event)) return false
    const port = validatePort(tab?.port)
    const id = validateId(tab?.id)
    return await focusTab(port, id, tab?.url)
  })

  ipcMain.handle('cp:send-message', async (event, payload) => {
    if (!isTrustedSender(event)) return { ok: false, error: 'Unauthorized' }
    try {
      const port = validatePort(payload?.port)
      const id = validateId(payload?.id)
      const text = validateText(payload?.text)
      const res = await sendMessage({
        userDataDir,
        port,
        tabId: id,
        text,
        onChunk: ({ tabKey, text: chunkText }) => {
          win?.webContents.send('cp:chunk', { tabKey, text: chunkText })
        }
      })
      return res
    } catch (err: any) {
      return { ok: false, error: err.message || String(err) }
    }
  })
  ipcMain.handle('bridge:send-message', async (event, payload) => {
    if (!isTrustedSender(event)) return { ok: false, error: 'Unauthorized' }
    try {
      const port = validatePort(payload?.port)
      const id = validateId(payload?.id)
      const text = validateText(payload?.text)
      const res = await sendMessage({
        userDataDir,
        port,
        tabId: id,
        text,
        onChunk: ({ tabKey, text: chunkText }) => {
          win?.webContents.send('cp:chunk', { tabKey, text: chunkText })
        }
      })
      return res
    } catch (err: any) {
      return { ok: false, error: err.message || String(err) }
    }
  })

  ipcMain.handle('cp:provider-message', async (event, payload: { apiKey: string; model: string; text: string }) => {
    if (!isTrustedSender(event)) return { ok: false, error: 'Unauthorized' }
    if (typeof payload?.apiKey !== 'string' || typeof payload?.model !== 'string' || typeof payload?.text !== 'string') return { ok: false, error: 'Invalid provider payload' }
    return await sendAnthropic(payload.apiKey, payload.model, [{ role: 'user', content: payload.text }], text => win?.webContents.send('cp:chunk', { tabKey: `provider:${payload.model}`, text }))
  })

  ipcMain.handle('cp:stop-generation', async (event, payload) => {
    if (!isTrustedSender(event)) return false
    const port = validatePort(payload?.port)
    const id = validateId(payload?.id)
    return await stopGeneration(userDataDir, port, id)
  })

  ipcMain.handle('cp:new-chat', async (event, payload) => {
    if (!isTrustedSender(event)) return false
    const port = validatePort(payload?.port)
    const id = validateId(payload?.id)
    return await newChat(userDataDir, port, id)
  })

  ipcMain.handle('cp:insert-draft', async (event, payload) => {
    if (!isTrustedSender(event)) return { ok: false }
    const port = validatePort(payload?.port)
    const id = validateId(payload?.id)
    const text = validateText(payload?.text)
    return await insertDraft(userDataDir, port, id, text)
  })

  ipcMain.handle('cp:ping-tab', async (event, payload) => {
    if (!isTrustedSender(event)) return { ok: false }
    const port = validatePort(payload?.port)
    const id = validateId(payload?.id)
    return await pingTab(userDataDir, port, id)
  })

  ipcMain.handle('cp:get-app-info', async event => {
    if (!isTrustedSender(event)) return {}
    return {
      dataPath: userDataDir,
      version: app.getVersion(),
      platform: process.platform,
      shortcut: 'Ctrl + Shift + P',
      chromeFound: !!findBrowser()
    }
  })

  ipcMain.handle('cp:apply-prefs', async (event, prefs) => {
    if (!isTrustedSender(event)) return false
    try {
      if (typeof prefs?.startup === 'boolean') {
        app.setLoginItemSettings({ openAtLogin: prefs.startup })
      }
      return true
    } catch {
      return false
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('will-quit', async () => {
  globalShortcut.unregisterAll()
  await store?.flush()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
