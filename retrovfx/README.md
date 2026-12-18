<div align="center">

# RetroVFX
### Browser-based analog video lab and real-time WebGL2 shader studio

[![Version](https://img.shields.io/badge/version-1.0.0-292d31?style=flat-square&color=EF3340)](https://github.com/AaronDaNoob/retrovfx)
[![License](https://img.shields.io/badge/license-MIT-292d31?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-18.3-292d31?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-292d31?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.4-292d31?style=flat-square&logo=vite)](https://vitejs.dev)
[![Deployment](https://img.shields.io/badge/Vercel-Live-292d31?style=flat-square&logo=vercel)](https://retrovfx.vercel.app)

[**Explore Live Demo**](https://retrovfx.vercel.app) · [**Report Bug**](https://github.com/AaronDaNoob/retrovfx/issues) · [**Request Feature**](https://github.com/AaronDaNoob/retrovfx/issues)

</div>

---

## Overview

**RetroVFX** is a high-performance, client-side creative suite for transforming modern video clips into authentic analog, vintage, and glitch aesthetics. Powered by single-pass WebGL2 fragment shaders and the Web Audio API, RetroVFX runs entirely in your browser—no server uploads, no accounts, and no heavy runtime dependencies required.

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot.png">
  <img src="./docs/screenshot.png" alt="RetroVFX Interface Preview" width="100%">
</picture>
<em><sub>RetroVFX editing workspace featuring live split-screen comparison and property inspector. (Replace `./docs/screenshot.png` with your actual asset)</sub></em>
</picture>
</div>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Preset & Export System](#preset--export-system)
- [Limitations & Roadmap](#limitations--roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **Real-Time WebGL2 Rendering**: Process video streams at full frame rates using optimized GPU fragment shaders.
- **Extensive Aesthetic Library**: Curated looks including 1994 VHS, Hi8 Camcorder, MiniDV, CRT Trinitron, Super 8 Film, Security Cam, ASCII Terminal, Dot Matrix, VCD Rip, and Psychedelic Hallucination.
- **Precision Control Panel**: Dedicated sliders for chromatic aberration, chroma bleed, line jitter, tracking errors, scanlines, halation bloom, luma/chroma grain, and macroblocking.
- **ASCII & Terminal Engine**: Real-time character grid and dot-matrix rendering with custom size, dithering, and color wheel tinting.
- **Psychedelic & Glitch Engine**: Wave distortion, tunnel zoom, RGB prism splitting, frame echoes, and signal tearing.
- **Camcorder OSD Overlays**: Authentic VCR bitmap overlay system with transport status (`PLAY`, `REC`), battery indicators, date/time stamps, and tape counters.
- **Portable Preset Files**: Save your custom adjustments to browser storage or export/import them as `.retrovfx.json` config files.
- **Synchronized Audio Export**: Capture processed video tracks alongside original audio via browser MediaRecorder APIs with zero drift.

---

## Tech Stack

<div align="center">

| Layer | Technology |
|---|---|
| **Framework** | React 18, TypeScript |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS v3, PostCSS |
| **Graphics** | WebGL2 (Custom GLSL Shaders) |
| **Audio** | Web Audio API (`MediaStreamDestination`) |
| **Analytics** | Supabase REST API (Visitor metrics & live presence) |
| **Deployment** | Vercel |

</div>

---

## Architecture

The rendering pipeline processes each video frame entirely on the GPU through a unified WebGL2 fragment shader before capture or display:

```mermaid
graph TD
    A[Source Video / Sample] --> B[HTML5 Video Element]
    B --> C[WebGL2 Texture Upload]
    C --> D[GLSL Fragment Shader Pipeline]
    D --> E[Curvature & Tape Jitter]
    D --> F[Chromatic Aberration & Bleed]
    D --> G[Scanlines, Halation & Grain]
    D --> H[ASCII / Glitch / Psychedelic FX]
    D --> I[Camcorder OSD Composite]
    I --> J[Preview Canvas / Split Comparison]
    I --> K[MediaRecorder CaptureStream + Web Audio]
    K --> L[Local Video Download]
```

---

## Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0.0 or higher)
- **npm** or **bun**

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AaronDaNoob/retrovfx.git
   cd retrovfx
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

### Production Build

To compile a production-ready bundle with type-checking:
```bash
npm run build
```
The output will be generated in the `dist/` directory. You can preview it locally using:
```bash
npm run preview
```

---

## Project Structure

```text
retrovfx/
├── public/                 # Static assets (e.g., sample clip)
├── src/
│   ├── components/         # UI components
│   │   ├── Inspector.tsx   # Right-side properties inspector & preset manager
│   │   └── ui.tsx          # Reusable sliders, toggles, buttons & color wheel
│   ├── engine/             # Core graphics, audio & export engines
│   │   ├── audio.ts        # Web Audio API monitoring & export routing
│   │   ├── exporter.ts     # MediaRecorder capture stream handler
│   │   ├── osd.ts          # VCR bitmap overlay painter
│   │   ├── params.ts       # Effect definitions, slider ranges & defaults
│   │   ├── presets.ts      # Built-in aesthetic presets
│   │   ├── renderer.ts     # WebGL2 context, shaders & texture management
│   │   ├── shaders.ts      # GLSL vertex & fragment shader programs
│   │   └── uniforms.ts     # Settings-to-uniform bindings
│   ├── App.tsx             # Labs editor workspace & transport controls
│   ├── Landing.tsx         # Editorial homepage, showcase & visitor counter
│   ├── index.css           # Design tokens, custom range inputs & scrollbars
│   └── main.tsx            # Hash router entry point
├── index.html              # HTML shell & web fonts
├── package.json            # Project dependencies & scripts
├── tailwind.config.js      # Tailwind theme configuration
└── tsconfig.json           # TypeScript configuration
```

---

## Usage & Export Notes

> [!NOTE]
> All video processing happens locally in your browser. Source files remain on your device and are never uploaded to any remote server.

- **Real-Time Export**: Exports run at real-time (`1×`) playback speed. A 30-second video takes approximately 30 seconds to encode. Keep the browser tab active and in the foreground during export to prevent background throttling.
- **Browser Codec Support**: Chrome 126+ supports direct MP4 (H.264/AAC) recording via MediaRecorder. Other browsers automatically fall back to WebM container recording.

---

## Roadmap & Known Limitations

- [x] WebGL2 single-pass fragment shader pipeline
- [x] Camcorder OSD overlays and preset file import/export
- [x] ASCII terminal, dot matrix, glitch, and psychedelic hallucination effects
- [ ] Multi-clip timeline sequencing *(Planned)*
- [ ] Custom LUTF support for film emulation *(Under Consideration)*

> [!WARNING]
> Firefox and Safari preview all shader effects perfectly, but browser-level `MediaRecorder` codec constraints may limit direct MP4 export encoding compared to Chromium-based browsers.

---

## Current Project Focus

RetroVFX keeps creative processing local and immediate, combining GPU shader experimentation with practical controls for previewing and exporting distinctive analog-inspired video looks.

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you want to add new shader effects, improve performance, or refine UI components.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingEffect`)
3. Commit your Changes (`git commit -m 'Add AmazingEffect shader'`)
4. Push to the Branch (`git origin push feature/AmazingEffect`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

---

<div align="center">
  <p>Built with precision by <a href="https://github.com/AaronDaNoob">AaronDaNoob</a></p>
</div>

---

### TODOs & Assets Checklist for You

To ensure your GitHub repository looks pristine, complete the following items:
1. **Screenshot / Demo GIF**: Capture a high-res screenshot of the application (ideally showing the Labs editor with a retro look applied) and place it at `./docs/screenshot.png`.
2. **License File**: Add an `LICENSE` file (e.g., MIT License) to your root folder if not already present.

---

### Suggested GitHub Repository Settings

- **Repository Description**: `Browser-based analog video lab and real-time WebGL2 shader studio for VHS, CRT, ASCII, and glitch effects.`
- **Topics / Tags**: `webgl`, `glsl`, `vhs`, `crt`, `video-editor`, `react`, `typescript`, `tailwindcss`, `shader-art`, `retro-vfx`
- **Social Preview Image**: Create and upload a `1280x640px` banner image featuring the RetroVFX wordmark over a dark analog grid or shader preview in your repository's **General Settings → Social preview**.
