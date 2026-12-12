# ClaudePool Beta

ClaudePool is a Windows-first Electron desktop workspace for organizing multiple independently authenticated Claude browser sessions. It provides a unified local interface for session management, conversation history, browser-tab discovery, explicit tab routing, usage visibility, and manual conversation migration.

ClaudePool stores workspace metadata and conversation history locally. Browser authentication remains inside each browser profile.

> **Important:** ClaudePool does not combine subscription quotas, bypass account limits, collect passwords, extract cookies, or silently route requests between accounts. Use only browser sessions and integrations you are authorized to control. ClaudePool's consumer-tab bridge is local and subject to Claude/Anthropic terms and browser limitations.

## What ClaudePool Does

- Registers and labels independently authenticated Claude browser sessions.
- Discovers authorized Claude tabs through localhost Chrome DevTools Protocol (CDP) endpoints.
- Filters discovered targets to actual Claude page tabs and ignores iframe targets such as `isolated-segment.html`.
- Lets each session explicitly choose a **Send** tab and a **Receive** tab.
- Keeps conversation histories separated by session.
- Shows archived conversations nested beneath their session in the sidebar.
- Preserves archived conversations when they are opened and restored.
- Allows users to open/focus linked tabs, migrate conversation context manually, and copy context as a fallback.
- Displays usage text when the connected tab exposes usage or reset information.
- Provides session status, latency, browser/profile metadata, availability, and routing information.
- Supports custom tab names and per-tab accent colors in the Sessions view.
- Supports dark/light preferences, command palette, notifications, tray behavior, and keyboard shortcuts.

## Important Limitations

ClaudePool does not have access to a browser's normal tabs unless the browser was started with a localhost CDP endpoint. A regular Chrome window started without remote debugging cannot be enumerated by a standalone desktop app.

The **Add Claude tab** action creates a dedicated browser profile and CDP port so separate Claude accounts can be signed in independently. Browser credentials remain in the browser profile and are never copied into ClaudePool.

The app does not combine account quotas or automatically bypass account restrictions. If a selected session is unavailable, ClaudePool reports the error rather than silently choosing another account.

## Requirements

- Windows 10 or later
- Node.js 20 or later recommended
- npm
- Google Chrome or Microsoft Edge
- A dedicated browser profile for each account you want to register

## Install and Run in Development

```powershell
cd C:\Users\Hp\Documents\coding\ClaudePool
npm install
npm run dev
```

If Electron does not appear after Vite starts, terminate stale processes and retry:

```powershell
Get-Process electron -ErrorAction SilentlyContinue | Stop-Process -Force
Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }

cd C:\Users\Hp\Documents\coding\ClaudePool
npm run dev
```

The development command starts Vite on `127.0.0.1:5173`, builds the Electron main/preload bundles, and opens the desktop window.

## Build and Run the Production Bundle

```powershell
cd C:\Users\Hp\Documents\coding\ClaudePool
npm run typecheck
npm run build:all
npm start
```

Build output:

- `dist-web/` — renderer bundle
- `dist-electron/main.cjs` — Electron main process
- `dist-electron/preload.cjs` — sandboxed preload bridge

## Create the Windows Installer

```powershell
npm run dist
```

The configured NSIS installer is written to `release/`. The package is configured for unsigned local builds. If electron-builder requires Windows symlink privileges, enable Windows Developer Mode or run the terminal elevated.

## Add Claude Accounts and Tabs

1. Start ClaudePool.
2. Open **Sessions**.
3. Click **Add Claude tab**.
4. ClaudePool creates a dedicated browser profile and assigns an available localhost CDP port.
5. Sign in to the desired Claude account in the new browser window.
6. Leave the Claude tab open.
7. ClaudePool discovers eligible tabs automatically during its background refresh.
8. Register the tab under a labeled session.

Each Add Claude tab action uses a unique profile identifier. Profiles are stored under the Electron application data directory, normally:

```text
%APPDATA%\ClaudePool\profiles\
```

CDP ports are allocated from the supported local range beginning at `9222`. The application persists profile-to-port mappings in `profiles.json`.

## Explicit Send and Receive Routing

A session can contain multiple detected Claude tabs. In the conversation header:

- **Send** selects the tab that receives the outgoing prompt.
- **Receive** selects the tab whose response belongs in the current ClaudePool conversation.

ClaudePool does not silently fall back to another account if the selected Send tab is unavailable. Select a valid detected tab or re-link the session.

Connection status is based on actual detected Claude page targets, not merely whether a CDP port responds. The connection check uses a real CDP round trip and displays measured latency.

## Conversations and History

Conversation state is isolated by session. The sidebar displays sessions and their archived conversations:

- Click a session to select it and expand its conversation list.
- Click an archived conversation to reopen it.
- Reopening a conversation does not delete it from history.
- Click **New conversation** to archive the current transcript and start a fresh local conversation.
- Conversation messages and archive metadata persist through the local application store.
- Removing a session removes its local messages and archived conversations after confirmation.

State is stored under:

```text
%APPDATA%\ClaudePool\state.json
```

Writes are debounced and persisted safely. Corrupt state files are renamed to `state.corrupt-<timestamp>.json` so they are not silently overwritten.

## Usage View

The **Usage** tab lists detected Claude tabs and displays usage text when the tab exposes it in its visible page DOM. This may include remaining messages, limits, cooldowns, reset times, or plan information depending on what the browser page makes available.

Usage information is best-effort. A missing usage value means the current tab did not expose a readable usage indicator; it is not interpreted as zero remaining quota.

## Session Customization

In the Sessions view, detected tabs support:

- Focus/open the browser tab.
- Rename the tab inside ClaudePool using the pencil control.
- Assign an accent color using the color picker.
- View the CDP port and usage text.

Custom names and colors are saved in local application state and remain stable across automatic browser discovery refreshes and restarts.

## Browser Integration Details

ClaudePool only considers browser targets that satisfy the bridge's allowed-origin rules:

- Target type is `page`.
- URL starts with an allowed origin, normally `https://claude.ai/`.
- Iframe-like targets containing `isolated-segment` are ignored.
- `devtools://`, `chrome-extension://`, and `about:` targets are rejected.
- Local CDP scanning is limited to ports `9222` through `9230`.

The selector candidates used for the browser bridge are centralized in:

```text
electron/bridge/claude-dom.ts
```

If Claude changes its page structure, selector overrides can be placed at:

```text
%APPDATA%\ClaudePool\selectors.override.json
```

## Diagnostics

Inspect browser targets without sending a message:

```powershell
npm run diagnose
```

The diagnostic command reports browser discovery and eligible Claude targets on supported CDP ports. It does not collect passwords, cookies, or authentication tokens.

## Tests and Verification

Run the available checks:

```powershell
npm run typecheck
npm run test
npm run test:e2e
npm run build:all
```

Current automated coverage includes:

- IPC payload validation boundaries.
- Persistent-store round trips.
- Corrupt state recovery.
- Claude target URL and iframe filtering.
- DOM-to-Markdown conversion.
- Mock CDP discovery behavior.

The e2e suite uses mock browser data and does not require a real Claude login. Real Claude DOM selectors can change over time, so use `npm run diagnose` when investigating a live browser integration issue.

## Electron Security Model

- `contextIsolation` is enabled.
- `nodeIntegration` is disabled.
- The renderer runs with Electron sandboxing enabled.
- The preload exposes only explicit `window.claudePool` methods.
- IPC sender validation rejects untrusted renderer frames.
- CDP traffic is restricted to localhost endpoints and approved ports.
- State persistence does not store browser credentials or cookies.
- External navigation is not loaded inside the application window.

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

## License

This beta repository does not currently declare a license.
