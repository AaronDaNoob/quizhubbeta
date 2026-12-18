import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('claudePool', {
  openLogin: (opts?: { profileId?: string }) => ipcRenderer.invoke('cp:open-login', opts),
  discoverTabs: () => ipcRenderer.invoke('cp:discover-tabs'),
  loadState: () => ipcRenderer.invoke('cp:load-state'),
  saveState: (state: unknown) => ipcRenderer.invoke('cp:save-state', state),
  getUsageInfo: (tab: { port: number; id: string }) => ipcRenderer.invoke('cp:get-usage', tab),
  focusTab: (tab: { port: number; id: string; url?: string }) => ipcRenderer.invoke('cp:focus-tab', tab),
  sendMessage: (payload: { port: number; id: string; text: string }) => ipcRenderer.invoke('cp:send-message', payload),
  providerMessage: (payload: { apiKey: string; model: string; text: string }) => ipcRenderer.invoke('cp:provider-message', payload),
  stopGeneration: (payload: { port: number; id: string }) => ipcRenderer.invoke('cp:stop-generation', payload),
  newChat: (payload: { port: number; id: string }) => ipcRenderer.invoke('cp:new-chat', payload),
  insertDraft: (payload: { port: number; id: string; text: string }) => ipcRenderer.invoke('cp:insert-draft', payload),
  pingTab: (payload: { port: number; id: string }) => ipcRenderer.invoke('cp:ping-tab', payload),
  getAppInfo: () => ipcRenderer.invoke('cp:get-app-info'),
  applyPrefs: (prefs: unknown) => ipcRenderer.invoke('cp:apply-prefs', prefs),
  onChunk: (cb: (payload: { tabKey: string; text: string }) => void) => {
    const handler = (_: any, payload: { tabKey: string; text: string }) => cb(payload)
    ipcRenderer.on('cp:chunk', handler)
    return () => {
      ipcRenderer.removeListener('cp:chunk', handler)
    }
  }
})
