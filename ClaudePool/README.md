# ClaudePool

ClaudePool is a secure, high-performance Windows Electron desktop application that provides a unified workspace for managing multiple independently authenticated Claude browser sessions via the Chrome DevTools Protocol (CDP).

---

## Key Features

- **Multi-Account Session Isolation:** Spin up and manage multiple isolated Chrome browser profiles (`--user-data-dir`) on dedicated remote debugging ports (`9222–9230`) so accounts never cross over.
- **CDP Bridge Integration:** Discovers open Claude tabs, connects securely over WebSockets, targets ProseMirror `contenteditable` inputs using CDP `Input.insertText`, and observes real assistant responses in real time.
- **Interactive Grid View:** Arrange, search, and monitor connected Claude tabs side-by-side in responsive 1, 2, or 3-column grids with instant chat routing and tab focusing.
- **Usage & Quota Metering:** Automatically scrapes remaining messages, limits, and cooldown details from connected Claude tabs.
- **Custom Tab Naming & Colors:** Customize names and pick accent colors for every detected Claude tab and session, fully persisted across restarts.
- **Robust Storage & Validation:** Atomic JSON file persistence under `%APPDATA%\ClaudePool`, robust IPC payload validation, and corruption recovery.
- **Warm Claude UI:** A polished, distraction-free warm dark/light interface with Markdown rendering, code highlighting, command palette (`Ctrl + K`), archived conversations, and system tray integration.

---

## Requirements

- Windows 10 or later
- Node.js 20 or later recommended
- npm
- Google Chrome or Microsoft Edge

---

## Development & Build Commands

- **Install dependencies:** `npm install`
- **Run in development mode:** `npm run dev`
- **Typecheck code:** `npm run typecheck`
- **Run unit tests:** `npm run test`
- **Run E2E tests:** `npm run test:e2e`
- **Diagnose active CDP tabs:** `npm run diagnose`
- **Build application bundle:** `npm run build:all`
- **Package Windows NSIS installer:** `npm run dist`

---

## Linking a Session

1. Open ClaudePool and navigate to **Sessions**.
2. Click **Add Claude tab** to launch a dedicated Chrome instance signed into Claude.
3. Sign in to your Claude account in the opened window.
4. ClaudePool automatically discovers the tab and links it to your workspace session.

---

## Explicit Send and Receive Routing

A session can contain multiple detected Claude tabs. In the conversation header:
- **Send** selects the tab that receives the outgoing prompt.
- **Receive** selects the tab whose response belongs in the current ClaudePool conversation.

ClaudePool never silently routes messages to another account.

---

## Selectors & Overrides

ClaudePool locates chat inputs, send buttons, and assistant response containers via robust candidate selectors defined in `electron/bridge/claude-dom.ts`. If Claude updates its DOM structure, you can supply custom overrides without rebuilding by placing a `selectors.override.json` file inside your application data directory (`%APPDATA%\ClaudePool\selectors.override.json`).

---

## Electron Security Model

- `contextIsolation` is enabled.
- `nodeIntegration` is disabled.
- The renderer runs with Electron sandboxing enabled.
- The preload exposes only explicit `window.claudePool` methods.
- IPC sender validation rejects untrusted renderer frames.
- CDP traffic is restricted to localhost endpoints and approved ports.
- State persistence does not store browser credentials or cookies.

---

## Project Structure

```text
ClaudePool/
├─ electron/
│  ├─ bridge/
│  │  ├─ cdp.ts
│  │  ├─ chrome.ts
│  │  ├─ claude-dom.ts
│  │  ├─ markdown.ts
│  │  └─ send.ts
│  ├─ ipc-validate.ts
│  ├─ main.ts
│  ├─ preload.cts
│  ├─ preload.ts
│  ├─ store.ts
│  └─ tsconfig.json
├─ scripts/
│  ├─ build-electron.mjs
│  └─ diagnose.mjs
├─ src/
│  ├─ main.tsx
│  ├─ polish.css
│  └─ vite-env.d.ts
├─ test/
│  ├─ e2e/
│  └─ unit/
├─ index.html
├─ package.json
├─ tsconfig.json
└─ README.md
```

---

## License

This beta repository does not currently declare a license.
