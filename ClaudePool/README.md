<div align="center">

# ClaudePool

**A unified desktop workspace for managing multiple independently authenticated Claude browser sessions locally.**

<p align="center">
  <img src="./docs/logo.png" width="120" alt="ClaudePool Logo" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/version-0.1.0-orange.svg?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/Electron-33.2-brightgreen.svg?style=flat-square" alt="Electron" />
  <img src="https://img.shields.io/badge/React-18.3-blueviolet.svg?style=flat-square" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-blue.svg?style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/build-passing-success.svg?style=flat-square" alt="Build Status" />
</p>

</div>

---

## Hero Section

**ClaudePool** is a secure, high-performance Windows Electron desktop application designed for power users and developers who juggle multiple Claude accounts. Instead of constantly switching between browser windows or managing complex API keys, ClaudePool discovers and connects to your signed-in Claude browser tabs via the Chrome DevTools Protocol (CDP), offering a centralized workspace complete with session isolation, conversation history, real-time quota metering, and custom tab routing.

---

## Demo & Screenshot

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot-light.png">
  <img src="./docs/screenshot.png" alt="ClaudePool Interface Preview" width="100%" style="border-radius: 8px; border: 1px solid #332e27;">
</picture>
<p><em>ClaudePool Workspace Preview (Dark Theme)</em></p>
</div>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture Diagram](#architecture-diagram)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration & Routing](#configuration--routing)
- [Security Model](#security-model)
- [Roadmap & Known Limitations](#roadmap--known-limitations)
- [Contributing & License](#contributing--license)

---

## Features

- **Multi-Account Session Isolation:** Spin up and manage multiple isolated Chrome browser profiles (`--user-data-dir`) on dedicated remote debugging ports (`9222–9230`) so accounts never cross over.
- **CDP Bridge Integration:** Discovers open Claude tabs, connects securely over WebSockets, targets ProseMirror `contenteditable` inputs using CDP `Input.insertText`, and observes real assistant responses in real time.
- **Interactive Grid View:** Arrange, search, and monitor connected Claude tabs side-by-side in responsive 1, 2, or 3-column grids with instant chat routing and tab focusing.
- **Usage & Quota Metering:** Automatically scrapes remaining messages, limits, and cooldown details from connected Claude tabs.
- **Custom Tab Naming & Colors:** Customize names and pick accent colors for every detected Claude tab and session, fully persisted across restarts.
- **Robust Storage & Validation:** Atomic JSON file persistence under `%APPDATA%\ClaudePool`, robust IPC payload validation, and corruption recovery.
- **Warm Claude UI:** A polished, distraction-free warm dark/light interface with Markdown rendering, code highlighting, command palette (`Ctrl + K`), archived conversations, and system tray integration.

---

## Tech Stack

<p align="center">
  <img src="https://img.shields.io/badge/Electron-2B2E3A?style=for-the-badge&logo=electron&logoColor=9FEAF9" alt="Electron" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
</p>

---

## Architecture Diagram

```mermaid
graph TD
    subgraph Electron Desktop App
        UI[React Renderer UI] -->|IPC / preload.ts| Main[Electron Main Process]
        Main --> Store[(Local Store %APPDATA%)]
        Main --> ChromeAdapter[Chrome Bridge & CDP Client]
    end

    ChromeAdapter -->|WebSocket / Port 9222-9230| Browser1[Isolated Chrome Profile 1 - Claude.ai]
    ChromeAdapter -->|WebSocket / Port 9222-9230| Browser2[Isolated Chrome Profile 2 - Claude.ai]

    style UI fill:#27231e,stroke:#d97757,stroke-width:2px,color:#f5eee5
    style Main fill:#27231e,stroke:#d97757,stroke-width:2px,color:#f5eee5
    style ChromeAdapter fill:#27231e,stroke:#10b981,stroke-width:2px,color:#f5eee5
    style Browser1 fill:#1e1b18,stroke:#423b32,color:#f5eee5
    style Browser2 fill:#1e1b18,stroke:#423b32,color:#f5eee5
```

---

## Getting Started

### Prerequisites

- **Windows 10 or later** (Windows-first desktop application)
- **Node.js 20+** and **npm**
- **Google Chrome** or **Microsoft Edge** installed on your system

### Installation & Development

Clone the repository and install dependencies:

```powershell
git clone https://github.com/AaronDaNoob/ClaudePool-beta.git
cd ClaudePool-beta
npm install
```

Start the application in development mode:

```powershell
npm run dev
```

> [!TIP]
> If Electron fails to start or ports conflict, close any running instances and restart:
> ```powershell
> Get-Process electron -ErrorAction SilentlyContinue | Stop-Process -Force
> npm run dev
> ```

### Building for Production

```powershell
npm run typecheck
npm run build:all
npm start
```

To package a standalone Windows NSIS installer (`release/`):

```powershell
npm run dist
```

---

## Project Structure

```text
ClaudePool/
├─ electron/
│  ├─ bridge/
│  │  ├─ cdp.ts             # WebSocket CDP client & session pooling
│  │  ├─ chrome.ts          # Browser discovery, launching & port scanning
│  │  ├─ claude-dom.ts      # Selectors & DOM interaction scripts
│  │  ├─ markdown.ts        # Pure DOM-to-Markdown walker
│  │  └─ send.ts            # Message queue, insertion & response observation
│  ├─ ipc-validate.ts       # Pure payload validators (ports, IDs, text)
│  ├─ main.ts               # Electron lifecycle, tray, shortcuts & IPC
│  ├─ preload.cts           # CommonJS sandboxed preload script
│  ├─ preload.ts            # TypeScript contextBridge definition
│  ├─ store.ts              # Atomic JSON persistence & corruption recovery
│  └─ tsconfig.json
├─ scripts/
│  ├─ build-electron.mjs    # esbuild bundling script for main/preload
│  └─ diagnose.mjs          # CLI CDP diagnostics tool
├─ src/
│  ├─ main.tsx              # React application entry & UI components
│  ├─ polish.css            # Warm Claude-themed stylesheet & variables
│  └─ vite-env.d.ts         # Renderer window.claudePool typings
├─ test/
│  ├─ e2e/                  # Playwright/Vitest E2E mock suites
│  └─ unit/                 # Vitest unit tests (store, chrome, markdown)
├─ index.html
├─ package.json
├─ tsconfig.json
└─ README.md
```

---

## Configuration & Routing

### Linking a Session
1. Navigate to **Sessions**.
2. Click **Add Claude tab** to launch an isolated Chrome profile on an available CDP port (`9222–9230`).
3. Sign in to your Claude account in the opened window and leave the tab open.
4. ClaudePool automatically discovers the tab and links it to your workspace session.

### Explicit Send and Receive Routing
In the conversation header:
- **Send:** Selects the specific Claude tab receiving outgoing prompts.
- **Receive:** Selects the Claude tab whose response belongs in the active conversation.

> [!NOTE]
> ClaudePool never silently routes prompts to another account or session.

### Selector Overrides
If Claude updates its DOM structure, you can supply custom overrides without rebuilding by placing a `selectors.override.json` file inside your application data directory:
```text
%APPDATA%\ClaudePool\selectors.override.json
```

---

## Security Model

- **Context Isolation:** Enabled (`contextIsolation: true`).
- **Node Integration:** Disabled (`nodeIntegration: false`).
- **Sandboxing:** Renderer runs with Electron sandboxing enabled.
- **IPC Validation:** All IPC payloads are strictly validated in `ipc-validate.ts`, and frames are checked against trusted origins.
- **Localhost Restriction:** CDP communication is restricted exclusively to local endpoints (`127.0.0.1`) on approved ports.
- **Credentials Safety:** Browser credentials and cookies remain safely inside your browser profiles; ClaudePool never reads or stores them.

---

## Roadmap & Known Limitations

- **Target ID Mutability:** Chrome DevTools target IDs change when a tab is closed/reopened or Chrome restarts. Custom tab names stored by target ID can occasionally require re-linking if the underlying tab is destroyed.
- **CDP Requirement:** Normal running browser tabs cannot be enumerated unless launched with `--remote-debugging-port`. The **Add Claude tab** feature automates this by launching dedicated profiles.

---

## Current Project Focus

ClaudePool is focused on dependable local session orchestration, clear account isolation, and a responsive desktop workflow for managing multiple Claude browser contexts.

## Contributing & License

Contributions, bug reports, and feature requests are welcome! Please feel free to open an issue or submit a pull request.

This project is open-source and available under the [MIT License](./LICENSE).
