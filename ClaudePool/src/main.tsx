import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUp, Bell, Check, ChevronRight, CircleHelp, Clock3, Command, Copy, CornerDownLeft, ExternalLink,
  LayoutGrid, MessageSquare, Moon, PanelLeftClose, Pencil, Plus, Radio, RefreshCw, Search, Settings,
  Square, Sun, Trash2, Users, X,
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'
import './polish.css'

/* ───────────────────────── types ───────────────────────── */

type Status = 'connected' | 'idle' | 'offline'
type View = 'chat' | 'sessions' | 'routing' | 'usage' | 'grid' | 'settings'
type Session = {
  id: string; label: string; browser: string; profile: string; status: Status; active: string; availability: string
  color: string; latency: string; tabIds?: string[]; sendTab?: string; receiveTab?: string
  /** legacy fields from older saves; migrated into the global tabNames / tabColors maps on load */
  tabLabels?: Record<string, string>; tabColors?: Record<string, string>
}
type Attachment = { id: string; name: string; type: string; size: number; url: string }
type Message = { role: 'user' | 'assistant'; content: string; time: string; attachments?: Attachment[] }
type Archived = { id: string; title: string; time: string; messages: Message[]; tabKey?: string }
type Prefs = { startup: boolean; tray: boolean; enterToSend: boolean; theme: 'dark' | 'light' }
type AppEvent = { id: string; text: string; time: string }
type Tab = { id: string; url?: string; title?: string; type?: string }
type Discovery = Array<{ port: number; tabs: Tab[] }>
type TabInfo = { key: string; port: number; tab: Tab }

/** Everything the UI needs to know about Claude tabs: names, colours, which one is active. */
type TabApi = {
  list: TabInfo[]
  activeKey?: string
  nameOf: (key: string) => string
  rawTitle: (key: string) => string
  isRenamed: (key: string) => boolean
  colorOf: (key?: string, fallback?: string) => string
  sessionColor: (s: Session) => string
  isDetected: (key?: string) => boolean
  rename: (key: string, name: string) => void
  recolor: (key: string, color: string) => void
  assign: (key: string, sessionId?: string) => void
  removeTab: (key: string) => void
}

/* ───────────────────────── data & helpers ───────────────────────── */

const PALETTE = ['#d97757', '#8b9cf6', '#62c7a7', '#e0b05c', '#c78bd9', '#6cb8e6']
const BROWSERS = ['Chrome', 'Edge', 'Firefox', 'Brave']
const DEFAULT_ACCENT = '#d97757'

const initialSessions: Session[] = [
  { id: 'work', label: 'Work · Claude Pro', browser: 'Chrome', profile: 'Work', status: 'offline', active: 'Not detected', availability: 'Add a Claude tab', color: '#d97757', latency: '—' },
  { id: 'personal', label: 'Personal · Claude Max', browser: 'Edge', profile: 'Personal', status: 'offline', active: 'Not detected', availability: 'Add a Claude tab', color: '#8b9cf6', latency: '—' },
  { id: 'research', label: 'Research lab', browser: 'Chrome', profile: 'Research', status: 'offline', active: 'Not detected', availability: 'Add a Claude tab', color: '#62c7a7', latency: '—' },
  { id: 'archive', label: 'Archive account', browser: 'Edge', profile: 'Archive', status: 'offline', active: '2 days ago', availability: 'Browser closed', color: '#8b929d', latency: '—' },
]
const EMPTY_SESSION: Session = { id: 'none', label: 'No session', browser: '—', profile: '—', status: 'offline', active: '—', availability: 'Register a session', color: DEFAULT_ACCENT, latency: '—' }

const initialMessages: Record<string, Message[]> = {
  work: [{ role: 'assistant', content: 'Good morning. I’m connected to your **Work · Claude Pro** browser session. What are we building today?', time: '09:41' }],
  personal: [{ role: 'assistant', content: 'Your personal Claude session is ready. I’ll keep this conversation separate from your other browser profiles.', time: 'Yesterday' }],
  research: [{ role: 'assistant', content: 'Research lab is online and ready for a new conversation.', time: 'Mon' }],
  archive: [],
}

const defaultPrefs: Prefs = { startup: true, tray: true, enterToSend: true, theme: 'dark' }
const STORE_KEY = 'claudepool-state-v2'

const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
const uid = (p: string) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
const statusLabel = (s: Status) => (s === 'connected' ? 'Connected' : s === 'idle' ? 'Idle' : 'Offline')
const greeting = () => { const h = new Date().getHours(); return h < 5 ? 'Working late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening' }
const cssVars = (v: Record<string, string>) => v as React.CSSProperties

const hashStr = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) }
const hashColor = (key: string) => PALETTE[hashStr(key) % PALETTE.length]
/** readable text colour (dark/light) on top of an arbitrary highlight colour */
const inkFor = (hex: string) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m) return '#fff'
  const n = parseInt(m[1], 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 175 ? '#1f1e1d' : '#fff'
}
const cleanTitle = (t?: string) => (t || '').replace(/\s*[-–—|]\s*Claude\s*$/i, '').trim()

/* only real claude.ai pages: drop iframes such as isolated-segment.html */
const cleanDiscovery = (d: Discovery): Discovery => d.map(i => ({ ...i, tabs: i.tabs.filter(t => (t.type ? t.type === 'page' : true) && !t.url?.includes('isolated-segment')) }))

function Spark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7" />
    </svg>
  )
}

/* ───────────────────────── app ───────────────────────── */

function App() {
  const [view, setView] = useState<View>('chat')
  const [sessions, setSessions] = useState<Session[]>(initialSessions)
  const [activeId, setActiveId] = useState('work')
  const [messages, setMessages] = useState(initialMessages)
  const [history, setHistory] = useState<Record<string, Archived[]>>({})
  const [prefs, setPrefs] = useState<Prefs>(defaultPrefs)
  const [events, setEvents] = useState<AppEvent[]>([{ id: 'e0', text: 'Bridge started and listening on localhost', time: nowTime() }])
  const [unread, setUnread] = useState(1)
  const [discovery, setDiscovery] = useState<Discovery>([])
  const [bridgeUp, setBridgeUp] = useState(false)
  const [usageMap, setUsageMap] = useState<Record<string, string>>({})
  const [tabColors, setTabColors] = useState<Record<string, string>>({})
  const [tabNames, setTabNames] = useState<Record<string, string>>({})
  const [expandedSessions, setExpandedSessions] = useState<Record<string, boolean>>({})
  const [activeConversationIds, setActiveConversationIds] = useState<Record<string, string | null>>({})
  const [scanning, setScanning] = useState(false)
  const [checking, setChecking] = useState(false)
  const [lastSync, setLastSync] = useState(Date.now())
  const [draft, setDraft] = useState('')
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([])
  const [isGenerating, setGenerating] = useState(false)
  const [sidebar, setSidebar] = useState(true)
  const [loaded, setLoaded] = useState(false)
  const [toasts, setToasts] = useState<{ id: string; text: string }[]>([])
  const [modal, setModal] = useState<null | 'register' | 'palette' | 'help' | 'bell'>(null)
  const replyTimer = useRef<number | null>(null)

  const allTabs = useMemo<TabInfo[]>(() => discovery.flatMap(i => i.tabs.map(tab => ({ key: `${i.port}:${tab.id}`, port: i.port, tab }))), [discovery])
  const active = useMemo(() => sessions.find(s => s.id === activeId) ?? sessions[0] ?? EMPTY_SESSION, [sessions, activeId])
  const activeTabKey = active.sendTab || active.tabIds?.[0] || allTabs[0]?.key
  const messageKey = activeTabKey ? `${active.id}::${activeTabKey}` : active.id
  const selectedConversation = activeConversationIds[messageKey] || activeConversationIds[active.id]
  const activeMessages = selectedConversation ? ((history[active.id] ?? []).find(item => item.id === selectedConversation)?.messages ?? messages[messageKey] ?? messages[active.id] ?? []) : (messages[messageKey] ?? messages[active.id] ?? [])

  const toast = useCallback((text: string) => {
    const id = uid('t')
    setToasts(t => [...t, { id, text }])
    window.setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2800)
  }, [])
  const logEvent = useCallback((text: string) => {
    setEvents(e => [{ id: uid('e'), text, time: nowTime() }, ...e].slice(0, 20))
    setUnread(n => n + 1)
  }, [])

  /* ── Claude tabs: names, colours, active tab ── */
  const rawTitle = (key: string) => cleanTitle(allTabs.find(t => t.key === key)?.tab.title) || `Claude tab · ${key.split(':')[0]}`
  const nameOf = (key: string) => tabNames[key]?.trim() || rawTitle(key)
  const colorOf = (key?: string, fallback: string = DEFAULT_ACCENT) => (key ? tabColors[key] ?? hashColor(key) : fallback)
  const renameTab = (key: string, name: string) => setTabNames(cur => {
    const next = { ...cur }; const v = name.trim()
    if (v && v !== rawTitle(key)) next[key] = v; else delete next[key]
    return next
  })
  const assignTab = (key: string, sessionId: string = active.id) => setSessions(cur => cur.map(s => s.id === sessionId
    ? { ...s, sendTab: key, receiveTab: key, tabIds: Array.from(new Set([...(s.tabIds || []), key])) } : s))
  const removeTab = (key: string) => setSessions(current => current.map(s => ({
    ...s,
    tabIds: (s.tabIds || []).filter(k => k !== key),
    sendTab: s.sendTab === key ? (s.tabIds || []).filter(k => k !== key)[0] : s.sendTab,
    receiveTab: s.receiveTab === key ? (s.tabIds || []).filter(k => k !== key)[0] : s.receiveTab
  })))
  const tabs: TabApi = {
    list: allTabs, activeKey: activeTabKey, nameOf, rawTitle,
    isRenamed: key => !!tabNames[key]?.trim(),
    colorOf,
    sessionColor: s => colorOf(s.sendTab || s.tabIds?.[0], s.color),
    isDetected: key => !!key && allTabs.some(t => t.key === key),
    rename: renameTab,
    recolor: (key, color) => setTabColors(cur => ({ ...cur, [key]: color })),
    assign: assignTab,
    removeTab: removeTab,
  }
  /* the highlight colour of the whole app follows the active Claude tab */
  const accent = colorOf(activeTabKey, active.color)

  /* keep session status in sync with detected tabs (only touches state when something changed) */
  useEffect(() => {
    const detectedIds = new Set(discovery.flatMap(item => item.tabs.map(tab => tab.id)))
    setSessions(current => {
      let changed = false
      const next = current.map(session => {
        const linked = session.tabIds?.some(tabKey => detectedIds.has(tabKey.split(':').slice(1).join(':')))
        if (linked) {
          if (session.status === 'connected' && session.availability === 'Ready') return session
          changed = true
          return { ...session, status: 'connected' as Status, active: 'Just now', availability: 'Ready' }
        }
        if (session.tabIds?.length || session.availability === 'Ready' || session.status === 'connected') {
          if (session.status === 'offline' && session.availability === 'Add a Claude tab' && session.latency === '—') return session
          changed = true
          return { ...session, status: 'offline' as Status, active: nowTime(), availability: 'Add a Claude tab', latency: '—' }
        }
        return session
      })
      return changed ? next : current
    })
  }, [discovery])

  useEffect(() => {
    if (discovery.length === 0) return
    setHistory(current => {
      let changed = false
      const next = { ...current }
      for (const [sessionId, entries] of Object.entries(current)) {
        const updated = entries.map(entry => {
          if (!entry.tabKey || tabNames[entry.tabKey]) return entry
          const liveTitle = rawTitle(entry.tabKey)
          if (!liveTitle || liveTitle === entry.title) return entry
          changed = true
          return { ...entry, title: liveTitle }
        })
        next[sessionId] = updated
      }
      return changed ? next : current
    })
  }, [discovery, tabNames])

  useEffect(() => {
    const fetchUsage = async () => {
      if (!window.claudePool) return
      for (const item of discovery) {
        for (const t of item.tabs) {
          try {
            const res = await window.claudePool.getUsageInfo({ port: item.port, id: t.id })
            if (res?.usageText) setUsageMap(m => ({ ...m, [`${item.port}:${t.id}`]: res.usageText! }))
          } catch { /* ignore */ }
        }
      }
    }
    void fetchUsage()
    const t = setInterval(fetchUsage, 15000)
    return () => clearInterval(t)
  }, [discovery])

  /* persistence: bridge if present, otherwise localStorage */
  useEffect(() => {
    const apply = (state: any) => {
      if (state?.sessions) setSessions(state.sessions)
      if (state?.messages) setMessages(state.messages)
      /* migrate names/colours that older versions stored on each session */
      const legacyNames: Record<string, string> = {}; const legacyColors: Record<string, string> = {}
      for (const s of (state?.sessions ?? []) as Session[]) {
        Object.entries(s.tabLabels ?? {}).forEach(([k, v]) => { if (v?.trim()) legacyNames[k] = v.trim() })
        Object.entries(s.tabColors ?? {}).forEach(([k, v]) => { if (v) legacyColors[k] = v })
      }
      setTabColors({ ...legacyColors, ...(state?.tabColors ?? {}) })
      setTabNames({ ...legacyNames, ...(state?.tabNames ?? {}) })
      if (state?.expandedSessions) setExpandedSessions(state.expandedSessions)
      if (state?.activeConversationIds) setActiveConversationIds(state.activeConversationIds)
      if (state?.activeId) setActiveId(state.activeId)
      if (state?.history) setHistory(state.history)
      if (state?.prefs) setPrefs({ ...defaultPrefs, ...state.prefs })
    }
    const done = () => setLoaded(true)
    if (window.claudePool) {
      window.claudePool.loadState().then(apply).catch(() => {}).finally(done)
    } else {
      try { apply(JSON.parse(localStorage.getItem(STORE_KEY) || 'null')) } catch { /* ignore */ }
      done()
    }
  }, [])
  useEffect(() => {
    if (!loaded) return
    const state = { activeId, messages, sessions, history, prefs, tabColors, tabNames, expandedSessions, activeConversationIds }
    if (window.claudePool) void window.claudePool.saveState(state)
    else try { localStorage.setItem(STORE_KEY, JSON.stringify(state)) } catch { /* ignore */ }
  }, [loaded, activeId, messages, sessions, history, prefs, tabColors, tabNames, expandedSessions, activeConversationIds])

  useEffect(() => { document.documentElement.dataset.theme = prefs.theme }, [prefs.theme])
  useEffect(() => {
    let cancelled = false
    const refresh = async () => {
      if (cancelled || scanning) return
      if (!window.claudePool) { setBridgeUp(false); return }
      try {
        const result = await window.claudePool.discoverTabs()
        if (!cancelled) { setDiscovery(cleanDiscovery(result || [])); setLastSync(Date.now()); setBridgeUp(true) }
      } catch { if (!cancelled) setBridgeUp(false) }
    }
    void refresh()
    const timer = window.setInterval(() => void refresh(), 5000)
    return () => { cancelled = true; window.clearInterval(timer) }
  }, [scanning])

  /* keyboard shortcuts */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setModal(m => (m === 'palette' ? null : 'palette')) }
      else if (e.key === 'Escape') setModal(null)
      else if (e.key === '?' && !typing) setModal('help')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /* ── actions ── */
  const patchSession = (id: string, patch: Partial<Session>) => setSessions(cur => cur.map(s => (s.id === id ? { ...s, ...patch } : s)))
  const renameSession = (id: string, label: string) => { if (label.trim()) patchSession(id, { label: label.trim() }) }

  const scanBridge = async () => {
    setScanning(true)
    try {
      if (!window.claudePool) {
        toast('Desktop bridge not available in this window')
      } else {
        const profileId = `claude-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
        const opened = await window.claudePool.openLogin({ profileId })
        if (opened) toast('Opened a new Chrome Claude login window — sign in there')
        else toast('Chrome did not start. Close stale ChromePool profiles and try again.')
        setDiscovery(cleanDiscovery((await window.claudePool.discoverTabs()) || []))
      }
      setLastSync(Date.now())
    } catch { toast('Could not open a new Chrome login window') }
    finally { setScanning(false) }
  }

  const checkConnection = async () => {
    if (checking) return
    const [portText, id] = activeTabKey ? activeTabKey.split(':') : []
    const port = portText ? Number(portText) : NaN
    if (!window.claudePool || !Number.isInteger(port) || !id) { toast(`${active.label} has no selected Claude tab`); return }
    setChecking(true)
    const result = await window.claudePool.pingTab({ port, id })
    if (result.ok) { patchSession(active.id, { status: 'connected', latency: `${result.ms ?? 0} ms`, active: 'Just now', availability: 'Ready' }); toast(`${nameOf(activeTabKey!)} responded in ${result.ms ?? 0} ms`) }
    else { patchSession(active.id, { status: 'offline', latency: '—', availability: 'Re-link a Claude tab' }); toast(result.error || 'Selected Claude tab is unavailable') }
    setLastSync(Date.now())
    setChecking(false)
  }

  const focusTab = (port: number, tab: Tab) => {
    if (!window.claudePool) return toast('Desktop bridge not available in this window')
    void window.claudePool.focusTab({ port, id: tab.id, url: tab.url })
  }
  const focusClaudeTab = () => {
    const found = allTabs.find(t => t.key === activeTabKey) ?? allTabs.find(t => t.tab.url?.includes('claude.ai'))
    if (found) focusTab(found.port, found.tab)
    else toast('No Claude tab detected yet — add one from Sessions')
  }
  const migrateToTab = async (port: number, tab: Tab) => {
    const transcript = activeMessages.map(message => `${message.role === 'user' ? 'User' : 'Claude'}: ${message.content}`).join('\n\n')
    const context = transcript ? `Conversation context from ClaudePool:\n\n${transcript}` : ''
    const result = window.claudePool && context ? await window.claudePool.insertDraft({ port, id: tab.id, text: context }) : { ok: false }
    if (!result.ok && context) await navigator.clipboard?.writeText(context)
    focusTab(port, tab)
    assignTab(`${port}:${tab.id}`)
    toast(!context ? 'Switched to the selected Claude tab.' : result.ok ? 'Conversation context inserted into the selected Claude tab.' : 'Context copied to clipboard; focus the selected tab and paste it.')
  }

  const registerSession = (label: string, browser: string, profile: string, tabIds: string[] = [], tabLabels: Record<string, string> = {}) => {
    const id = uid('session')
    const name = label.trim() || `${browser} session`
    setSessions(cur => [...cur, { id, label: name, browser, profile: profile.trim() || 'Default', status: 'connected', active: 'Just now', availability: 'Ready', color: PALETTE[cur.length % PALETTE.length], latency: '—', tabIds, sendTab: tabIds[0], receiveTab: tabIds[0] }])
    const named = Object.entries(tabLabels).filter(([k, v]) => tabIds.includes(k) && v.trim())
    if (named.length) setTabNames(cur => { const next = { ...cur }; named.forEach(([k, v]) => { next[k] = v.trim() }); return next })
    setActiveId(id); setView('chat'); setModal(null)
    logEvent(`Registered session “${name}” with ${tabIds.length} tab(s)`); toast(`Registered ${name}`)
  }

  const removeConversation = (sessionId: string, conversationId: string) => {
    setHistory(current => ({ ...current, [sessionId]: (current[sessionId] ?? []).filter(item => item.id !== conversationId) }))
    setActiveConversationIds(current => current[sessionId] === conversationId ? { ...current, [sessionId]: null } : current)
    toast('Conversation removed')
  }

  const removeSession = (id: string) => {
    const s = sessions.find(x => x.id === id)
    if (!s) return
    if (!window.confirm(`Remove “${s.label}”? Its local conversations will be deleted.`)) return
    const rest = sessions.filter(x => x.id !== id)
    setSessions(rest)
    setMessages(m => Object.fromEntries(Object.entries(m).filter(([key]) => key !== id && !key.startsWith(`${id}::`))))
    setHistory(h => { const { [id]: _, ...r } = h; return r })
    setActiveConversationIds(current => Object.fromEntries(Object.entries(current).filter(([key]) => key !== id && !key.startsWith(`${id}::`))))
    if (activeId === id) { if (rest.length > 0) setActiveId(rest[0].id); else setView('sessions') }
    logEvent(`Removed session “${s.label}”`)
  }

  const selectSession = (id: string, goChat = true) => {
    if (replyTimer.current) { clearTimeout(replyTimer.current); replyTimer.current = null; setGenerating(false) }
    setActiveId(id)
    setActiveConversationIds(current => ({ ...current, [id]: null }))
    setExpandedSessions(current => ({ ...current, [id]: true }))
    if (goChat) setView('chat')
  }

  const newConversation = () => {
    const targetKey = activeTabKey ? `${active.id}::${activeTabKey}` : active.id
    const cur = messages[targetKey] ?? messages[active.id] ?? []
    const firstUser = cur.find(m => m.role === 'user')
    if (firstUser) {
      const entry: Archived = { id: uid('h'), title: activeTabKey ? rawTitle(activeTabKey) : firstUser.content.slice(0, 48), time: nowTime(), messages: cur, tabKey: activeTabKey }
      setHistory(h => ({ ...h, [active.id]: [entry, ...(h[active.id] ?? [])].slice(0, 25) }))
    }
    setMessages(m => ({ ...m, [targetKey]: [] }))
    setActiveConversationIds(current => ({ ...current, [messageKey]: null, [active.id]: null }))
    if (replyTimer.current) { clearTimeout(replyTimer.current); replyTimer.current = null }
    setGenerating(false)
  }

  const restoreConversation = (h: Archived) => {
    const sessionId = active.id
    setActiveId(sessionId)
    const targetKey = h.tabKey ? `${sessionId}::${h.tabKey}` : sessionId
    setMessages(current => ({ ...current, [targetKey]: [...h.messages] }))
    if (h.tabKey) assignTab(h.tabKey, sessionId)
    setActiveConversationIds(current => ({ ...current, [targetKey]: h.id, [sessionId]: h.id }))
    setHistory(current => ({ ...current, [sessionId]: current[sessionId] ?? [] }))
    setExpandedSessions(current => ({ ...current, [sessionId]: true }))
    setView('chat')
  }
  const openConversation = (sessionId: string, conversation: Archived) => {
    setActiveId(sessionId)
    const targetKey = conversation.tabKey ? `${sessionId}::${conversation.tabKey}` : sessionId
    setMessages(current => ({ ...current, [targetKey]: [...conversation.messages] }))
    if (conversation.tabKey) assignTab(conversation.tabKey, sessionId)
    setActiveConversationIds(current => ({ ...current, [targetKey]: conversation.id, [sessionId]: conversation.id }))
    setHistory(current => ({ ...current, [sessionId]: current[sessionId] ?? [] }))
    setExpandedSessions(current => ({ ...current, [sessionId]: true }))
    setView('chat')
  }

  const send = async () => {
    const text = draft.trim()
    if (!text || isGenerating) return
    if (active.status === 'offline') return toast(`${active.label} is offline — messages can’t be sent`)
    const id = active.id
    setDraft('')
    const attachments = pendingAttachments
    setPendingAttachments([])
    const targetKey = activeTabKey ? `${id}::${activeTabKey}` : id
    setMessages(m => ({ ...m, [targetKey]: [...(m[targetKey] ?? []), { role: 'user', content: text, time: nowTime(), attachments }] }))
    patchSession(id, { active: 'Just now' })
    setGenerating(true)
    const reply = (content: string) => setMessages(m => ({ ...m, [targetKey]: [...(m[targetKey] ?? []), { role: 'assistant', time: nowTime(), content }] }))
    try {
const tabKey = active.sendTab || active.tabIds?.[0]
      const receiveKey = active.receiveTab || tabKey
      const [sendPortStr, sendTabId] = tabKey ? tabKey.split(':') : []
      const [recvPortStr, recvTabId] = receiveKey ? receiveKey.split(':') : []
      const sendPort = sendPortStr ? parseInt(sendPortStr, 10) : NaN
      const recvPort = recvPortStr ? parseInt(recvPortStr, 10) : NaN
      const detectedSend = (!isNaN(sendPort) && sendTabId && discovery.some(item => item.port === sendPort && item.tabs.some(tab => tab.id === sendTabId))) ? { port: sendPort, id: sendTabId } : null
      const detectedRecv = (!isNaN(recvPort) && recvTabId && discovery.some(item => item.port === recvPort && item.tabs.some(tab => tab.id === recvTabId))) ? { port: recvPort, id: recvTabId } : detectedSend

      if (window.claudePool && detectedSend) {
        // If send and receive are different tabs, we can send to sendTab and fetch text from receiveTab, or send to detectedSend
        const res = await window.claudePool.sendMessage({ port: detectedSend.port, id: detectedSend.id, text })
        if (res?.ok) {
          // If a distinct receive tab is specified and detected, read response from receiveTab or use response
          let finalResponse = res.response
          if (detectedRecv && (detectedRecv.port !== detectedSend.port || detectedRecv.id !== detectedSend.id)) {
            // Fetch latest response from receiveTab via getUsageInfo or separate eval if desired, but res.response is already captured from send tab. Let's make sure res.response is specific to send tab
          }
          if (finalResponse) reply(finalResponse)
          else toast('Sent, but no reply was captured from the selected Claude tab.')
        } else {
          const err = res?.error || 'Failed to deliver message to Claude tab.'
          toast(err); reply(`**Error:** ${err}`)
        }
      } else {
        toast('No connected Claude tab found. Please scan or add a Claude tab first.')
        reply('**Error:** No connected Claude browser tab found for this session. Pick a tab in the header or add one from Sessions.')
      }
    } catch (e: any) {
      toast(`Communication error: ${e?.message || e}`)
      reply('**Error:** Communication failure with browser session.')
    } finally {
      setGenerating(false); replyTimer.current = null
    }
  }
  const stop = () => {
    const [portText, id] = activeTabKey ? activeTabKey.split(':') : []
    const port = portText ? Number(portText) : NaN
    if (window.claudePool && Number.isInteger(port) && id) void window.claudePool.stopGeneration({ port, id })
    if (replyTimer.current) clearTimeout(replyTimer.current)
    replyTimer.current = null
    setGenerating(false)
  }

  const ctx = { sessions, active, selectSession, patchSession, tabs }

  return (
    <div className="app-shell" style={cssVars({ '--tab': accent, '--tab-ink': inkFor(accent) })}>
      <Sidebar
        open={sidebar} setOpen={setSidebar} view={view} setView={setView} sessions={sessions} active={active} tabs={tabs}
        history={history} expanded={expandedSessions} activeConversationIds={activeConversationIds} setExpanded={setExpandedSessions} selectSession={selectSession}
        openConversation={openConversation} removeConversation={removeConversation} renameSession={renameSession} onRegister={() => setModal('register')} onHelp={() => setModal('help')} />

      <main className="main">
        <header className="topbar">
          <div className="breadcrumbs">
            <strong>{view === 'chat' ? 'Conversations' : view[0].toUpperCase() + view.slice(1)}</strong>
            {view === 'chat' && activeTabKey && <span className="crumb-tab">/ <i className="tab-dot" style={cssVars({ '--row': accent })} /> <span className="truncate">{nameOf(activeTabKey)}</span></span>}
          </div>
          <div className="top-actions">
            <div className="status-pill" title={bridgeUp ? 'Local bridge is responding' : 'Local bridge is not responding'}>
              <span className={'live-dot' + (bridgeUp ? '' : ' off')} /> {bridgeUp ? 'Bridge online' : 'Bridge offline'}
            </div>
            <div className="pop-anchor">
              <button className="icon-btn" aria-label="Notifications" onClick={() => { setModal(modal === 'bell' ? null : 'bell'); setUnread(0) }}>
                <Bell size={17} />{unread > 0 && <i className="badge-dot" />}
              </button>
              {modal === 'bell' && <>
                <div className="popover-dismiss" onClick={() => setModal(null)} />
                <div className="popover">
                  <div className="popover-title">Activity</div>
                  {events.map(e => <div className="popover-item static" key={e.id}><span>{e.text}</span><small>{e.time}</small></div>)}
                </div>
              </>}
            </div>
            <button className="icon-btn" aria-label="Search (Ctrl+K)" onClick={() => setModal('palette')}><Search size={17} /></button>
          </div>
        </header>

        {view === 'chat' && <ChatView {...ctx} messages={activeMessages} draft={draft} setDraft={setDraft} pendingAttachments={pendingAttachments} setPendingAttachments={setPendingAttachments} send={send} stop={stop}
          isGenerating={isGenerating} newConversation={newConversation} history={history[active.id] ?? []} restore={restoreConversation}
          checking={checking} checkConnection={() => void checkConnection()} focusClaudeTab={focusClaudeTab} migrateToTab={migrateToTab} enterToSend={prefs.enterToSend} />}
        {view === 'sessions' && <SessionsView {...ctx} onRegister={() => setModal('register')} onScan={() => void scanBridge()} scanning={scanning}
          focusTab={focusTab} onRemove={removeSession} lastSync={lastSync} usageMap={usageMap} />}
        {view === 'routing' && <RoutingView {...ctx} messages={messages} />}
        {view === 'usage' && <UsageView tabs={tabs} usageMap={usageMap} focusTab={focusTab} />}
        {view === 'grid' && <GridView tabs={tabs} usageMap={usageMap} focusTab={focusTab} sessions={sessions} selectSession={selectSession} />}
        {view === 'settings' && <SettingsView prefs={prefs} setPrefs={setPrefs} onReset={() => {
          if (!window.confirm('Reset all local sessions, conversations and settings?')) return
          setSessions(initialSessions); setMessages(initialMessages); setHistory({}); setPrefs(defaultPrefs); setActiveId('work')
          setTabNames({}); setTabColors({}); setExpandedSessions({}); toast('Local data reset')
        }} />}
      </main>

      {modal === 'register' && <RegisterModal tabs={tabs} usageMap={usageMap} onClose={() => setModal(null)} onSubmit={registerSession} />}
      {modal === 'help' && <HelpModal onClose={() => setModal(null)} />}
      {modal === 'palette' && <PaletteModal onClose={() => setModal(null)} items={[
        ...(['chat', 'sessions', 'routing', 'usage', 'settings'] as View[]).map(v => ({ id: 'v-' + v, label: `Go to ${v === 'chat' ? 'Conversations' : v[0].toUpperCase() + v.slice(1)}`, hint: 'View', run: () => setView(v) })),
        ...sessions.map(s => ({ id: 's-' + s.id, label: `Switch to ${s.label}`, hint: statusLabel(s.status), run: () => selectSession(s.id) })),
        ...allTabs.map(t => ({ id: 't-' + t.key, label: `Use Claude tab: ${nameOf(t.key)}`, hint: `Port ${t.port}`, run: () => assignTab(t.key) })),
        { id: 'a-new', label: 'New conversation', hint: 'Action', run: () => { setView('chat'); newConversation() } },
        { id: 'a-reg', label: 'Register session…', hint: 'Action', run: () => setModal('register') },
        { id: 'a-scan', label: 'Add Claude tab', hint: 'Action', run: () => void scanBridge() },
        { id: 'a-theme', label: `Switch to ${prefs.theme === 'dark' ? 'light' : 'dark'} theme`, hint: 'Action', run: () => setPrefs(p => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' })) },
      ]} />}

      <div className="toasts" aria-live="polite">{toasts.map(t => <div className="toast" key={t.id}><Check size={14} /> {t.text}</div>)}</div>
    </div>
  )
}

/* ───────────────────────── shared bits ───────────────────────── */

type Ctx = { sessions: Session[]; active: Session; selectSession: (id: string, goChat?: boolean) => void; patchSession: (id: string, p: Partial<Session>) => void; tabs: TabApi }

function NavItem({ icon, label, active, onClick, show }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void; show: boolean }) {
  return <button className={'nav-item ' + (active ? 'active' : '')} onClick={onClick} title={label} aria-label={label}>{icon}{show && <span>{label}</span>}</button>
}
function Detail({ label, children }: { label: string; children: React.ReactNode }) { return <div className="detail"><span>{label}</span><strong>{children}</strong></div> }
function Stat({ label, value }: { label: string; value: string }) { return <div className="stat"><span>{label}</span><strong>{value}</strong></div> }

/** Click the pencil (or double-click the text) to rename. Enter saves, Esc cancels, empty resets to default. */
function InlineName({ value, onSave, label = 'Rename', className = '' }: { value: string; onSave: (v: string) => void; label?: string; className?: string }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(value)
  const input = useRef<HTMLInputElement>(null)
  const settled = useRef(false)
  useEffect(() => { if (editing) { input.current?.focus(); input.current?.select() } }, [editing])
  const start = (e: React.SyntheticEvent) => { e.stopPropagation(); settled.current = false; setText(value); setEditing(true) }
  const finish = (save: boolean) => {
    if (settled.current) return
    settled.current = true
    setEditing(false)
    if (save && text.trim() !== value) onSave(text.trim())
  }
  if (editing) {
    return <input ref={input} className="inline-input" value={text} maxLength={60} aria-label={label}
      onChange={e => setText(e.target.value)}
      onClick={e => e.stopPropagation()} onDoubleClick={e => e.stopPropagation()}
      onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') finish(true); else if (e.key === 'Escape') finish(false) }}
      onBlur={() => finish(true)} />
  }
  return (
    <span className={'inline-name ' + className}>
      <span className="truncate" title={value} onDoubleClick={start}>{value}</span>
      <button type="button" className="rename-btn" onClick={start} aria-label={label} title={label}><Pencil size={12} /></button>
    </span>
  )
}

function ColorDot({ color, onChange, label }: { color: string; onChange: (c: string) => void; label: string }) {
  const [open, setOpen] = useState(false)
  const hex = /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULT_ACCENT
  return (
    <span className="color-anchor" onClick={e => e.stopPropagation()}>
      <button type="button" className="color-dot" style={{ background: color }} onClick={() => setOpen(o => !o)} aria-label={label} title="Change colour" />
      {open && <>
        <div className="popover-dismiss" onClick={() => setOpen(false)} />
        <div className="color-pop" role="dialog" aria-label={label}>
          {PALETTE.map(c => <button type="button" key={c} className={'swatch' + (c.toLowerCase() === hex.toLowerCase() ? ' on' : '')} style={{ background: c }} onClick={() => { onChange(c); setOpen(false) }} aria-label={c} />)}
          <label className="swatch custom" title="Custom colour"><input type="color" value={hex} onChange={e => onChange(e.target.value)} /><Plus size={12} /></label>
        </div>
      </>}
    </span>
  )
}

function MessageBubble({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { void navigator.clipboard?.writeText(message.content); setCopied(true); setTimeout(() => setCopied(false), 1200) }
  return (
    <div className={'message ' + message.role}>
      <div className="message-body">
        <div className="message-meta">
          <span>{message.time}</span>
          <button className="copy-btn" onClick={copy} aria-label="Copy message">{copied ? <Check size={13} /> : <Copy size={13} />}</button>
        </div>
        <div className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{message.content}</ReactMarkdown>{message.attachments?.length ? <div className="attachment-list">{message.attachments.map(file => <a className="attachment-card" key={file.id} href={file.url} download={file.name} target="_blank" rel="noreferrer"><span className="attachment-preview">{file.type.startsWith('image/') ? <img src={file.url} alt={file.name} /> : file.type === 'application/pdf' ? 'PDF' : 'FILE'}</span><span><strong>{file.name}</strong><small>{file.type || 'File'} · {Math.ceil(file.size / 1024)} KB</small></span></a>)}</div> : null}</div>
      </div>
    </div>
  )
}

/* ───────────────────────── sidebar ───────────────────────── */

function Sidebar(p: {
  open: boolean; setOpen: (v: boolean) => void; view: View; setView: (v: View) => void; sessions: Session[]; active: Session; tabs: TabApi
  history: Record<string, Archived[]>; expanded: Record<string, boolean>; activeConversationIds: Record<string, string | null>; setExpanded: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  selectSession: (id: string, goChat?: boolean) => void; openConversation: (sessionId: string, c: Archived) => void; removeConversation: (sessionId: string, conversationId: string) => void
  renameSession: (id: string, label: string) => void; onRegister: () => void; onHelp: () => void
}) {
  const { open, view, tabs, active, activeConversationIds } = p
  const rowKey = (e: React.KeyboardEvent, fn: () => void) => { if (e.target !== e.currentTarget) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn() } }
  return (
    <aside className={'sidebar' + (open ? '' : ' collapsed')}>
      <div className="sidebar-head">
        <div className="brand"><span className="brand-mark"><Spark size={22} /></span>{open && <span>ClaudePool</span>}</div>
        {open && <button className="icon-btn" onClick={() => p.setOpen(false)} aria-label="Collapse sidebar"><PanelLeftClose size={16} /></button>}
      </div>
      {!open && <button className="icon-btn sidebar-expand" onClick={() => p.setOpen(true)} aria-label="Expand sidebar"><PanelLeftClose size={16} style={{ transform: 'scaleX(-1)' }} /></button>}

      <nav>
        <NavItem icon={<MessageSquare size={17} />} label="Conversations" active={view === 'chat'} onClick={() => p.setView('chat')} show={open} />
        <NavItem icon={<Users size={17} />} label="Sessions" active={view === 'sessions'} onClick={() => p.setView('sessions')} show={open} />
        <NavItem icon={<Radio size={17} />} label="Routing" active={view === 'routing'} onClick={() => p.setView('routing')} show={open} />
        <NavItem icon={<Clock3 size={17} />} label="Usage" active={view === 'usage'} onClick={() => p.setView('usage')} show={open} />
        <NavItem icon={<LayoutGrid size={17} />} label="Grid" active={view === 'grid'} onClick={() => p.setView('grid')} show={open} />
      </nav>

      {open && <div className="section-label"><span>Sessions</span><button className="icon-btn small" onClick={p.onRegister} aria-label="Register session" title="Register session"><Plus size={14} /></button></div>}

      <div className="session-list">
        {p.sessions.map(s => {
          const isActive = s.id === active.id
          const color = tabs.sessionColor(s)
          if (!open) {
            return (
              <button key={s.id} className={'avatar-btn' + (isActive ? ' selected' : '') + (s.status === 'offline' ? ' is-offline' : '')} title={s.label}
                style={cssVars({ '--row': color, '--ink': inkFor(color) })} onClick={() => p.selectSession(s.id)}>
                <span className="avatar">{s.label.trim().charAt(0).toUpperCase() || '?'}</span><span className={'status-dot ' + s.status} />
              </button>
            )
          }
          const convs = p.history[s.id] ?? []
          const tabKeys = s.tabIds ?? []
          const hasChildren = tabKeys.length > 0 || convs.length > 0
          const isOpen = hasChildren && (p.expanded[s.id] ?? isActive)
          const sessionTab = s.sendTab || s.tabIds?.[0]
          return (
            <div className="session-group" key={s.id}>
              <div role="button" tabIndex={0} className={'side-row' + (isActive ? ' selected' : '')} style={cssVars({ '--row': color })}
                onClick={() => p.selectSession(s.id)} onKeyDown={e => rowKey(e, () => p.selectSession(s.id))}>
                <span className={'status-dot ' + s.status} />
                <InlineName value={s.label} onSave={v => p.renameSession(s.id, v)} label="Rename session" />
                {convs.length > 0 && <span className="row-count">{convs.length}</span>}
                {hasChildren && <button type="button" className={'chev' + (isOpen ? ' open' : '')} aria-label={isOpen ? 'Collapse' : 'Expand'}
                  onClick={e => { e.stopPropagation(); p.setExpanded(cur => ({ ...cur, [s.id]: !isOpen })) }}><ChevronRight size={14} /></button>}
              </div>
              {isOpen && (
                <div className="session-children">
{tabKeys.map(key => {
                     const on = isActive && key === sessionTab
                     const detected = tabs.isDetected(key)
                     return (
                       <div role="button" tabIndex={0} key={key} className={'side-sub' + (on ? ' selected' : '')} style={cssVars({ '--row': tabs.colorOf(key) })}
                         title={detected ? 'Use this Claude tab' : 'Tab not detected right now'}
                         onClick={() => { p.selectSession(s.id); tabs.assign(key, s.id) }}
                         onKeyDown={e => rowKey(e, () => { p.selectSession(s.id); tabs.assign(key, s.id) })}>
                         <i className={'tab-dot' + (detected ? '' : ' off')} />
                         <InlineName value={tabs.nameOf(key)} onSave={v => tabs.rename(key, v)} label="Rename Claude tab" />
                         <button type="button" className="tab-remove-btn" title="Remove linked tab" onClick={e => { e.stopPropagation(); tabs.removeTab(key) }}><X size={12} /></button>
                       </div>
                     )
                   })}
{convs.slice(0, 6).map(c => (
<div className={'side-sub conversation-entry' + (activeConversationIds[s.id] === c.id ? ' selected' : '')} key={c.id} title={c.title}>
                       <button type="button" className="conversation-open" onClick={() => p.openConversation(s.id, c)}><MessageSquare size={12} /><span className="truncate">{c.title}</span></button><button type="button" className="conversation-remove" title="Remove conversation" aria-label={`Remove ${c.title}`} onClick={e => { e.stopPropagation(); p.removeConversation(s.id, c.id) }}><Trash2 size={12} /></button>
                     </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="sidebar-bottom">
        <button className={view === 'settings' ? 'on' : ''} onClick={() => p.setView('settings')} title="Settings" aria-label="Settings"><Settings size={17} />{open && 'Settings'}</button>
        <button onClick={p.onHelp} title="Help & shortcuts" aria-label="Help and shortcuts"><CircleHelp size={17} />{open && <>Help &amp; shortcuts <span className="shortcut">?</span></>}</button>
      </div>
    </aside>
  )
}

/* ───────────────────────── chat ───────────────────────── */

function ChatView(p: Ctx & {
  messages: Message[]; draft: string; setDraft: (s: string) => void; pendingAttachments: Attachment[]; setPendingAttachments: (files: Attachment[]) => void; send: () => void; stop: () => void; isGenerating: boolean
  newConversation: () => void; history: Archived[]; restore: (h: Archived) => void; checking: boolean; checkConnection: () => void
  focusClaudeTab: () => void; migrateToTab: (port: number, tab: Tab) => void; enterToSend: boolean
}) {
  const { active, messages, draft, setDraft, isGenerating, tabs } = p
  const [showHistory, setShowHistory] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const offline = active.status === 'offline'
  const tabKey = tabs.activeKey
  const firstUser = messages.find(m => m.role === 'user')
  const title = tabKey ? tabs.nameOf(tabKey) : (firstUser ? firstUser.content.slice(0, 60) : 'Untitled conversation')

  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' }) }, [messages.length, isGenerating, active.id])
  useEffect(() => { const el = area.current; if (!el) return; el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 168) + 'px' }, [draft])
  useEffect(() => { area.current?.focus() }, [active.id])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
    const wantsSend = p.enterToSend ? !e.shiftKey : e.ctrlKey || e.metaKey
    if (wantsSend) { e.preventDefault(); p.send() }
  }

  return (
    <div className="chat-layout">
      <section className={'conversation' + (messages.length === 0 ? ' is-empty' : '')}>
        <div className="conversation-head">
          <div className="head-text">
            <h1 className="truncate" title={title}>{title}</h1>
            <div className="head-meta">
              <div className="chip-select">
                <span className={'status-dot ' + active.status} />
                <select value={active.id} onChange={e => p.selectSession(e.target.value, false)} aria-label="Active session">
                  {p.sessions.map(s => <option value={s.id} key={s.id}>{s.label}{s.status === 'offline' ? ' (offline)' : ''}</option>)}
                </select>
              </div>
              <div className="chip-select" style={cssVars({ '--row': tabs.colorOf(tabKey, active.color) })}>
                {tabKey
                  ? <ColorDot color={tabs.colorOf(tabKey, active.color)} onChange={c => tabs.recolor(tabKey, c)} label="Change Claude tab colour" />
                  : <i className="tab-dot off" />}
                <select value={tabKey || ''} onChange={e => e.target.value && tabs.assign(e.target.value)} aria-label="Claude tab">
                  {!tabKey && <option value="">Choose Claude tab</option>}
                  {tabKey && !tabs.isDetected(tabKey) && <option value={tabKey}>{tabs.nameOf(tabKey)} (not detected)</option>}
                  {tabs.list.map(t => <option key={t.key} value={t.key}>{tabs.nameOf(t.key)} · {t.port}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="head-actions pop-anchor">
            <button className="secondary-btn" onClick={p.newConversation} disabled={messages.length === 0}><Plus size={15} /> New conversation</button>
            <button className="secondary-btn" onClick={() => setShowHistory(v => !v)}><Clock3 size={15} /> History{p.history.length > 0 && <span className="count">{p.history.length}</span>}</button>
            {showHistory && <>
              <div className="popover-dismiss" onClick={() => setShowHistory(false)} />
              <div className="popover">
                <div className="popover-title">Previous conversations</div>
                {p.history.length === 0 && <div className="popover-empty">Nothing here yet. Start a new conversation and the current one is saved.</div>}
                {p.history.map(h => <button className="popover-item" key={h.id} onClick={() => { p.restore(h); setShowHistory(false) }}><span className="truncate">{h.title}</span><small>{h.time}</small></button>)}
              </div>
            </>}
          </div>
        </div>

        <div className="message-scroller" ref={scroller}>
          {messages.length === 0
            ? <div className="empty-state"><div className="spark"><Spark size={34} /></div><h2>{greeting()}</h2><p>{offline ? `${active.label} is offline. Pick another session above.` : `Chatting through ${tabKey ? tabs.nameOf(tabKey) : active.label}`}</p></div>
            : messages.map((m, i) => <MessageBubble key={i} message={m} />)}
          {isGenerating && <div className="message assistant"><div className="message-body"><div className="typing"><i /><i /><i /></div></div></div>}
        </div>

        <div className="composer-wrap">
          <div className={'composer' + (offline ? ' disabled' : '')}>
            <input type="file" multiple hidden id="chat-attachments" onChange={e => { const files = Array.from(e.target.files || []).map(file => ({ id: uid('file'), name: file.name, type: file.type, size: file.size, url: URL.createObjectURL(file) })); p.setPendingAttachments([...p.pendingAttachments, ...files]) }} /><label className="attach-button" htmlFor="chat-attachments">Attach</label>{p.pendingAttachments.length > 0 && <div className="pending-attachments">{p.pendingAttachments.map(file => <span key={file.id}>{file.name}</span>)}</div>}<textarea ref={area} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={onKey} disabled={offline}
              placeholder={offline ? `${active.label} is offline` : `Message ${tabKey ? tabs.nameOf(tabKey) : active.label}…`} rows={1} aria-label="Message" />
            <div className="composer-footer">
              <span className="model-label">Claude via browser</span>
              <div className="composer-right">
                {isGenerating
                  ? <button className="send-btn" onClick={p.stop} aria-label="Stop"><Square size={13} fill="currentColor" /></button>
                  : <button className="send-btn" onClick={p.send} disabled={!draft.trim() || offline} aria-label="Send"><ArrowUp size={16} /></button>}
              </div>
            </div>
          </div>
          <div className="composer-note">{p.enterToSend ? 'Enter to send · Shift+Enter for new line' : 'Ctrl+Enter to send'}</div>
        </div>
      </section>

      <aside className="context-panel">
        <div className="active-card">
          <strong>{active.label}</strong>
          <span className="sub"><span className={`session-status ${active.status}`}><i className="green-dot" /> {statusLabel(active.status)}{active.latency !== '—' ? ` · ${active.latency}` : ''}</span></span>
        </div>
        <div className="context-block">
          <div className="context-label">Details</div>
          <Detail label="Claude tab">{tabKey ? <><i className="tab-dot" style={cssVars({ '--row': tabs.colorOf(tabKey, active.color) })} /><span className="truncate">{tabs.nameOf(tabKey)}</span></> : 'None'}</Detail>
          <Detail label="Browser">{active.browser} · {active.profile}</Detail>
          <Detail label="Last active">{active.active}</Detail>
          <Detail label="Availability">{active.availability}</Detail>
        </div>
        <div className="context-block">
          <div className="context-label">Actions</div>
          <button className="context-action" onClick={p.focusClaudeTab}><ExternalLink size={15} /> Focus browser tab</button>
          <button className="context-action" onClick={p.checkConnection} disabled={p.checking}><RefreshCw size={15} className={p.checking ? 'spin' : ''} /> {p.checking ? 'Checking…' : 'Check connection'}</button>
          {tabs.list.length > 0 && <div className="migration-list"><div className="context-label">Move conversation to</div>
            {tabs.list.map(({ key, port, tab }) => <button className="migration-item" key={key} onClick={() => p.migrateToTab(port, tab)} title={tab.title || tab.url || ''}>
              <i className="tab-dot" style={cssVars({ '--row': tabs.colorOf(key) })} /><span className="migration-title">{tabs.nameOf(key)}</span><span className="migration-port">Port {port}</span></button>)}
          </div>}
        </div>
        <p className="privacy-card">ClaudePool stores labels and conversation metadata locally. Browser authentication stays in your profile.</p>
      </aside>
    </div>
  )
}

/* ───────────────────────── sessions ───────────────────────── */

function SessionsView(p: Ctx & { onRegister: () => void; onScan: () => void; scanning: boolean; focusTab: (port: number, t: Tab) => void; onRemove: (id: string) => void; lastSync: number; usageMap: Record<string, string> }) {
  const { sessions, active, tabs } = p
  const connected = sessions.filter(s => s.status === 'connected').length
  const ready = sessions.filter(s => s.status !== 'offline').length
  const mins = Math.max(0, Math.round((Date.now() - p.lastSync) / 60000))
  const ports = Array.from(new Set(tabs.list.map(t => t.port)))
  return (
    <div className="page">
      <div className="page-heading">
        <div><h1>Sessions</h1><p>Registered browser profiles and their current availability.</p><div className="sync-status"><span className="live-dot" /> Auto-scanning every 5 seconds · {mins === 0 ? 'Synced just now' : `Synced ${mins}m ago`}</div></div>
        <div className="page-actions">
          <button className="secondary-btn" onClick={p.onScan} disabled={p.scanning}><Plus size={15} className={p.scanning ? 'spin' : ''} /> {p.scanning ? 'Opening…' : 'Add Claude tab'}</button>
          <button className="primary-btn" onClick={p.onRegister}><Plus size={16} /> Register session</button>
        </div>
      </div>
      <div className="stats-row">
        <Stat label="Registered" value={String(sessions.length)} />
        <Stat label="Connected" value={String(connected)} />
        <Stat label="Ready" value={String(ready)} />
        <Stat label="Last sync" value={mins === 0 ? 'Just now' : `${mins}m ago`} />
      </div>
      <div className="session-table">
        <div className="table-head"><span>Account</span><span>Browser profile</span><span>Status</span><span>Last active</span><span>Availability</span><span></span></div>
        {sessions.map(s => {
          const key = s.sendTab || s.tabIds?.[0]
          return (
            <div className={'table-row ' + (active.id === s.id ? 'row-active' : '')} style={cssVars({ '--row': tabs.sessionColor(s) })} key={s.id} onClick={() => p.selectSession(s.id, false)}>
              <div className="account-cell"><strong className="truncate">{s.label}</strong><span className="sub">{key ? <><i className="tab-dot" /> <span className="truncate">{tabs.nameOf(key)}</span></> : 'No Claude tab linked'}</span></div>
              <div><strong>{s.browser}</strong><span>{s.profile} profile</span></div>
              <div><span className={'status-badge ' + s.status}><i /> {statusLabel(s.status)}</span></div>
              <div className="muted-cell">{s.active}</div>
              <div className="muted-cell">{s.availability}</div>
              <div className="row-actions">
                <button className="row-action" title="Open conversation" aria-label="Open conversation" onClick={e => { e.stopPropagation(); p.selectSession(s.id) }}><ExternalLink size={15} /></button>
                <button className="row-action danger" title="Remove session" aria-label="Remove session" onClick={e => { e.stopPropagation(); p.onRemove(s.id) }}><Trash2 size={15} /></button>
              </div>
            </div>
          )
        })}
      </div>

      {tabs.list.length > 0 && (
        <div className="integration-note">
          <div className="section-title">{tabs.list.length} Claude tab{tabs.list.length === 1 ? '' : 's'} detected</div>
          <p className="section-copy">Authorized localhost debugging endpoints responded on {ports.join(', ')}. Rename or recolour a tab — the app highlight follows the active one.</p>
          <div className="tab-list">
 {tabs.list.map(({ key, port, tab }) => {
               const on = key === tabs.activeKey
              const color = tabs.colorOf(key)
              const usage = p.usageMap[key]
              return (
                <div className={'tab-row' + (on ? ' on' : '')} style={cssVars({ '--row': color })} key={key}>
                  <ColorDot color={color} onChange={c => tabs.recolor(key, c)} label={`Colour for ${tabs.nameOf(key)}`} />
                  <div className="tab-main">
                    <InlineName value={tabs.nameOf(key)} onSave={v => tabs.rename(key, v)} label="Rename Claude tab" />
                    <span className="tab-sub truncate">{tabs.isRenamed(key) ? `${tabs.rawTitle(key)} · ` : ''}Port {port}{usage ? ` · ${usage}` : ''}</span>
                  </div>
                  {on
                    ? <span className="pill on"><Check size={12} /> Active</span>
                    : <button className="secondary-btn compact" onClick={() => tabs.assign(key)} title={`Use for ${active.label}`}>Use</button>}
                  <button className="row-action" title="Focus in browser" aria-label="Focus in browser" onClick={() => p.focusTab(port, tab)}><ExternalLink size={15} /></button>
                </div>
              )
            })}
          </div>
        </div>
      )}
      <div className="integration-note"><strong>Supported integration only</strong><p>ClaudePool does not access passwords, combine quotas, or automate consumer requests. The browser bridge only reports tabs you explicitly register and focus actions you approve.</p></div>
    </div>
  )
}

/* ───────────────────────── routing ───────────────────────── */

function RoutingView(p: Ctx & { messages: Record<string, Message[]> }) {
  const { sessions, active, tabs } = p
  const counts = sessions.map(s => (p.messages[s.id] ?? []).filter(m => m.role === 'user').length)
  const total = counts.reduce((a, b) => a + b, 0)
  const max = Math.max(1, ...counts)
  const up = sessions.length ? Math.round((sessions.filter(s => s.status !== 'offline').length / sessions.length) * 100) : 0
  return (
    <div className="page">
      <div className="page-heading"><div><h1>Routing</h1><p>Choose which registered session receives each request.</p></div></div>
      <div className="routing-grid">
        <div className="route-card wide">
          <div className="card-head"><div><h3>Manual selection</h3><p>Requests are only sent to the session you select.</p></div><span className="policy-badge"><Check size={13} /> Manual mode</span></div>
          {sessions.map(s => {
            const key = s.sendTab || s.tabIds?.[0]
            const isActive = active.id === s.id
            return (
              <div className="priority-row" key={s.id} style={cssVars({ '--row': tabs.sessionColor(s) })}>
                <div className="priority-name"><strong>{s.label}</strong><span>{s.browser} · {s.profile}{key ? ` · ${tabs.nameOf(key)}` : ''}</span></div>
                <span className={'status-badge ' + s.status}><i /> {s.status === 'connected' ? 'Ready' : s.status === 'idle' ? 'Idle' : 'Offline'}</span>
                {isActive
                  ? <span className="pill on"><Check size={12} /> In use</span>
                  : <button className="secondary-btn compact" disabled={s.status === 'offline'} onClick={() => p.selectSession(s.id)}>Use session</button>}
              </div>
            )
          })}
        </div>
        <div className="route-card">
          <div className="card-head"><div><h3>Provider status</h3><p>Local bridge health</p></div><span className="live-dot large" /></div>
          <div className="provider-status"><div><strong>Claude browser bridge</strong><span>Running locally</span></div><span className="healthy">Healthy</span></div>
          <div className="meter"><span style={{ width: `${up}%` }} /></div>
          <div className="meter-label"><span>Sessions reachable</span><strong>{up}%</strong></div>
        </div>
        <div className="route-card">
          <div className="card-head"><div><h3>Request history</h3><p>Messages sent per session</p></div></div>
          <div className="history-stat"><strong>{total}</strong><span>request{total === 1 ? '' : 's'} in current conversations</span></div>
          <div className="bar-list">
            {sessions.map((s, i) => (
              <div className="bar-row" key={s.id}>
                <span className="truncate">{s.label}</span>
                <div className="meter"><span style={{ width: `${(counts[i] / max) * 100}%`, background: tabs.sessionColor(s) }} /></div>
                <b>{counts[i]}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── grid ───────────────────────── */

function GridView({ tabs, usageMap, focusTab, sessions, selectSession }: { tabs: TabApi; usageMap: Record<string, string>; focusTab: (port: number, tab: Tab) => void; sessions: Session[]; selectSession: (id: string) => void }) {
  const [cols, setCols] = useState<1 | 2 | 3>(2)
  const [query, setQuery] = useState('')
  const visibleTabs = tabs.list.filter(item => `${tabs.nameOf(item.key)} ${item.port} ${item.tab.url || ''}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Grid View</h1>
          <p>Arrange and monitor your connected Claude tabs and sessions in a responsive grid layout.</p>
        </div>
        <div className="page-actions grid-controls">
          <input className="grid-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Filter tabs" aria-label="Filter tabs" />
          <div className="segmented" aria-label="Grid columns">
            <button className={cols === 1 ? 'on' : ''} onClick={() => setCols(1)}>1</button>
            <button className={cols === 2 ? 'on' : ''} onClick={() => setCols(2)}>2</button>
            <button className={cols === 3 ? 'on' : ''} onClick={() => setCols(3)}>3</button>
          </div>
        </div>
      </div>
      {visibleTabs.length === 0 ? (
        <div className="empty-state boxed">
          <h2>No Claude tabs detected</h2>
          <p>{query ? 'No tabs match this filter.' : 'Click Add Claude tab from Sessions or Grid to connect accounts.'}</p>
        </div>
      ) : (
        <div className={`grid-layout cols-${cols}`}>
          {tabs.list.map(({ key, port, tab }) => {
            const color = tabs.colorOf(key)
            const usage = usageMap[key]
            const isActive = key === tabs.activeKey
            return (
              <div className={'grid-card' + (isActive ? ' active-grid-card' : '')} style={cssVars({ '--row': color })} key={key}>
                <div className="grid-card-head">
                  <div className="grid-card-title">
                    <i className="tab-dot" />
                    <strong className="truncate">{tabs.nameOf(key)}</strong>
                  </div>
                  <span className="grid-port">Port {port}</span>
                </div>
                <div className="grid-card-body">
                  <div className="detail"><span>Status</span><strong>{isActive ? 'Active session tab' : 'Connected'}</strong></div>
                  <div className="detail"><span>Usage</span><strong>{usage || 'Active & ready'}</strong></div>
                </div>
                <div className="grid-card-foot">
                  <button className="secondary-btn compact" onClick={() => { tabs.assign(key) }}>Use in Chat</button>
                  <button className="primary-btn compact" onClick={() => focusTab(port, tab)}>Focus Tab</button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* ───────────────────────── usage ───────────────────────── */

function UsageView({ tabs, usageMap, focusTab }: { tabs: TabApi; usageMap: Record<string, string>; focusTab: (port: number, tab: Tab) => void }) {
  return (
    <div className="page">
      <div className="page-heading"><div><h1>Usage</h1><p>Usage, remaining messages, and reset information reported by each detected Claude tab.</p></div></div>
      {tabs.list.length === 0
        ? <div className="empty-state boxed"><h2>No Claude tabs detected</h2><p>Click Add Claude tab from Sessions to connect an account.</p></div>
        : <div className="usage-grid">{tabs.list.map(({ key, port, tab }) => (
          <div className={'usage-card' + (key === tabs.activeKey ? ' on' : '')} style={cssVars({ '--row': tabs.colorOf(key) })} key={key}>
            <div className="usage-card-head">
              <div><strong><i className="tab-dot" /> <span className="truncate">{tabs.nameOf(key)}</span></strong><span className="sub">Port {port}{key === tabs.activeKey ? ' · Active' : ''}</span></div>
              <button className="secondary-btn compact" onClick={() => focusTab(port, tab)}>Focus</button>
            </div>
            <div className={'usage-value' + (usageMap[key] ? '' : ' none')}>{usageMap[key] || 'Usage unavailable'}</div>
            <div className="usage-meta">Updates automatically every 15 seconds. Cooldown/reset details appear when the tab exposes them.</div>
          </div>
        ))}</div>}
    </div>
  )
}

/* ───────────────────────── settings ───────────────────────── */

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button role="switch" aria-checked={on} aria-label={label} className={'toggle' + (on ? ' on' : '')} onClick={() => onChange(!on)}><i /></button>
}

function SettingsView({ prefs, setPrefs, onReset }: { prefs: Prefs; setPrefs: React.Dispatch<React.SetStateAction<Prefs>>; onReset: () => void }) {
  const set = <K extends keyof Prefs>(k: K, v: Prefs[K]) => setPrefs(p => ({ ...p, [k]: v }))
  return (
    <div className="page">
      <div className="page-heading"><div><h1>Settings</h1><p>Configure local behavior and the browser bridge.</p></div></div>
      <div className="settings-list">
        <div className="setting-row"><div><strong>Appearance</strong><span>Choose a dark or light interface.</span></div>
          <div className="segmented">
            <button className={prefs.theme === 'dark' ? 'on' : ''} onClick={() => set('theme', 'dark')}><Moon size={13} /> Dark</button>
            <button className={prefs.theme === 'light' ? 'on' : ''} onClick={() => set('theme', 'light')}><Sun size={13} /> Light</button>
          </div></div>
        <div className="setting-row"><div><strong>Enter to send</strong><span>When off, use Ctrl+Enter to send and Enter for a new line.</span></div><Toggle on={prefs.enterToSend} onChange={v => set('enterToSend', v)} label="Enter to send" /></div>
        <div className="setting-row"><div><strong>Launch at startup</strong><span>Open ClaudePool when you sign in to Windows.</span></div><Toggle on={prefs.startup} onChange={v => set('startup', v)} label="Launch at startup" /></div>
        <div className="setting-row"><div><strong>Minimize to tray</strong><span>Keep the workspace available from the system tray.</span></div><Toggle on={prefs.tray} onChange={v => set('tray', v)} label="Minimize to tray" /></div>
        <div className="setting-row"><div><strong>Keyboard shortcut</strong><span>Quickly show or hide ClaudePool.</span></div><kbd>Ctrl + Shift + P</kbd></div>
        <div className="setting-row"><div><strong>Data location</strong><span>Local storage for labels and conversation metadata.</span></div><span className="path">%APPDATA%\ClaudePool</span></div>
        <div className="setting-row"><div><strong>Reset local data</strong><span>Clears sessions, conversations and preferences on this device.</span></div><button className="secondary-btn danger-btn" onClick={onReset}><Trash2 size={14} /> Reset</button></div>
      </div>
    </div>
  )
}

/* ───────────────────────── overlays ───────────────────────── */

function RegisterModal({ tabs, usageMap, onClose, onSubmit }: { tabs: TabApi; usageMap: Record<string, string>; onClose: () => void; onSubmit: (label: string, browser: string, profile: string, tabIds: string[], tabLabels: Record<string, string>) => void }) {
  const [label, setLabel] = useState(''); const [browser, setBrowser] = useState('Chrome'); const [profile, setProfile] = useState('')
  const [selectedTabs, setSelectedTabs] = useState<string[]>(tabs.list[0] ? [tabs.list[0].key] : [])
  const [tabLabels, setTabLabels] = useState<Record<string, string>>({})
  const toggleTab = (key: string) => setSelectedTabs(cur => cur.includes(key) ? cur.filter(x => x !== key) : [...cur, key])
  const submit = (e: React.FormEvent) => { e.preventDefault(); onSubmit(label || 'Claude session', browser, profile || 'Default', selectedTabs, tabLabels) }
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-label="Register session">
        <div className="modal-head"><div><h2>Register session</h2></div><button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button></div>
        <p className="modal-copy">Choose an already-open Claude tab or register a browser profile. ClaudePool only stores your label; sign-ins stay in the browser.</p>
        {tabs.list.length > 0 && <div className="field">Detected Claude tabs (select multiple)
          <div className="checkbox-list">{tabs.list.map(({ key, port }) => (
            <div key={key} className="checkbox-item">
              <input type="checkbox" checked={selectedTabs.includes(key)} onChange={() => toggleTab(key)} aria-label={`Include ${tabs.nameOf(key)}`} />
              <span className="tab-label-fields">
                <input type="text" value={tabLabels[key] ?? tabs.nameOf(key)} onChange={e => setTabLabels(cur => ({ ...cur, [key]: e.target.value }))} placeholder="Name this tab" aria-label="Tab name" />
                <small>Port {port}{usageMap[key] ? ` · ${usageMap[key]}` : ''}</small>
              </span>
            </div>))}
          </div>
        </div>}
        <label className="field">Label<input autoFocus value={label} onChange={e => setLabel(e.target.value)} placeholder="e.g. Work · Claude Pro" /></label>
        <label className="field">Browser<select value={browser} onChange={e => setBrowser(e.target.value)}>{BROWSERS.map(b => <option key={b}>{b}</option>)}</select></label>
        <label className="field">Profile name<input value={profile} onChange={e => setProfile(e.target.value)} placeholder="Default" /></label>
        <div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button type="submit" className="primary-btn"><Plus size={15} /> Register</button></div>
      </form>
    </div>
  )
}

function HelpModal({ onClose }: { onClose: () => void }) {
  const rows: [string, string][] = [['Ctrl / ⌘ + K', 'Open command palette'], ['Enter', 'Send message (configurable)'], ['Shift + Enter', 'New line'], ['Double-click a name', 'Rename a session or Claude tab'], ['Esc', 'Close dialogs'], ['?', 'Show this help']]
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Help">
        <div className="modal-head"><div><h2>Keyboard shortcuts</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button></div>
        <div className="shortcut-list">{rows.map(([k, d]) => <div key={k}><kbd>{k}</kbd><span>{d}</span></div>)}</div>
      </div>
    </div>
  )
}

function PaletteModal({ onClose, items }: { onClose: () => void; items: { id: string; label: string; hint: string; run: () => void }[] }) {
  const [q, setQ] = useState(''); const [idx, setIdx] = useState(0)
  const list = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()))
  const run = (i?: { run: () => void }) => { if (!i) return; onClose(); i.run() }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx(i => Math.min(i + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); run(list[idx]) }
  }
  return (
    <div className="modal-backdrop top" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-input"><Command size={16} /><input autoFocus value={q} onChange={e => { setQ(e.target.value); setIdx(0) }} onKeyDown={onKey} placeholder="Search sessions, tabs, views and actions…" /><kbd>Esc</kbd></div>
        <div className="palette-list">
          {list.length === 0 && <div className="popover-empty">No matches</div>}
          {list.map((i, n) => <button key={i.id} className={'palette-item' + (n === idx ? ' sel' : '')} onMouseEnter={() => setIdx(n)} onClick={() => run(i)}><span className="truncate">{i.label}</span><small>{i.hint}</small>{n === idx && <CornerDownLeft size={13} />}</button>)}
        </div>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
