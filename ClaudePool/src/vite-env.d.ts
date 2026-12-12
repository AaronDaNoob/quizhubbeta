interface Window {
  claudePool?: {
    openLogin: (opts?: { profileId?: string }) => Promise<boolean>
    discoverTabs: () => Promise<Array<{ port: number; tabs: Array<{ id: string; url?: string; title?: string; type?: string }> }>>
    loadState: () => Promise<unknown>
    saveState: (state: unknown) => Promise<boolean>
    getUsageInfo: (tab: { port: number; id: string }) => Promise<{ usageText?: string }>
    focusTab: (tab: { port: number; id: string; url?: string }) => Promise<boolean>
    sendMessage: (payload: { port: number; id: string; text: string }) => Promise<{ ok: boolean; response?: string; error?: string; tabId?: string }>
    providerMessage: (payload: { apiKey: string; model: string; text: string }) => Promise<{ ok: boolean; response?: string; error?: string }>
    stopGeneration: (payload: { port: number; id: string }) => Promise<boolean>
    newChat: (payload: { port: number; id: string }) => Promise<boolean>
    insertDraft: (payload: { port: number; id: string; text: string }) => Promise<{ ok: boolean; error?: string }>
    pingTab: (payload: { port: number; id: string }) => Promise<{ ok: boolean; ms?: number; error?: string }>
    getAppInfo: () => Promise<{ dataPath?: string; version?: string; platform?: string; shortcut?: string; chromeFound?: boolean }>
    applyPrefs: (prefs: unknown) => Promise<boolean>
    onChunk: (cb: (payload: { tabKey: string; text: string }) => void) => () => void
  }
}
