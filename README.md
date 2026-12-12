<div align="center">

<img src="./docs/logo.png" alt="DrumVault Logo" width="120" height="120">

# DrumVault

**A high-performance sound kit and sample marketplace web application designed for music producers, beatmakers, and sound designers.**

Explore curated sound libraries, audition multi-track demo previews with a persistent audio player, publish your own kits via ZIP archives or cloud links, and analyze track keys and tempos directly in your browser.

[**Explore Live Demo**](https://drumvault-aaron.vercel.app/#/) &bull; [Key & BPM Analyzer](https://drumvault-aaron.vercel.app/#/analyzer) &bull; [Producers Directory](https://drumvault-aaron.vercel.app/#/producers)

<br>

[![GitHub License](https://img.shields.io/github/license/AaronDaNoob/drumvault-beta?style=flat-square&color=ff5a1f)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-ff5a1f?style=flat-square)](package.json)
[![Vercel Deployment](https://img.shields.io/badge/vercel-production-000000?style=flat-square&logo=vercel)](https://drumvault-aaron.vercel.app)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Storage-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com)

</div>

---

## Table of Contents

- [About DrumVault](#about-drumvault)
- [Preview](#preview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Database & Storage Security](#database--storage-security)
- [Roadmap & Limitations](#roadmap--limitations)
- [Contributing](#contributing)
- [License](#license)

---

## About DrumVault

**DrumVault** bridges the gap between independent sound designers and music producers looking for professional-grade audio assets. Built as a lightning-fast single-page application backed by Supabase Postgres and Storage, DrumVault provides an frictionless browsing experience, secure authenticated downloads, and robust creator publishing tools without heavy framework bloat.

---

## Preview

> [!NOTE]
> Add a high-resolution screenshot of the Explore feed to `./docs/screenshot.png` (light/dark mode variants can be placed in `./docs/` as well).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot-light.png">
  <img src="./docs/screenshot.png" alt="DrumVault Explore Feed Preview" width="100%">
</picture>

---

## Key Features

### 🎧 Audio & Catalog Experience
- **Interactive Explore Feed**: Browse soundkits, drumkits, beat packs, vocal presets, samples, and SFX with real-time category counts and multi-filter support.
- **Persistent Bottom Audio Player**: Seamlessly audition audio previews across routes with a global player, waveform progress bar, volume controls, and queue skipping.
- **Multi-Track Demo Previews**: Soundkits support up to 3 embedded demo preview tracks with independent play buttons.
- **Secure Authenticated Downloads**: One-click downloads for free packs backed by Supabase signed URLs and download counters.

### 🎹 Client-Side Key & BPM Analyzer (`#/analyzer`)
- **Zero-Upload Privacy**: Complete tempo and musical key detection executed entirely locally in your browser via Web Audio API and Web Workers.
- **Dual Key Detection Engines**: Essentia.js (WASM) KeyExtractor + high-precision harmonic/percussive separation algorithm with Krumhansl-Schmuckler profile voting.
- **Loop Region Analysis**: Highlight any section of an audio waveform to analyze key and tempo within that specific region.
- **Tempo Matching & Time-Stretch**: Audition loops with pitch preservation or match playback to any target BPM.

### 🛠️ Producer Studio & Creator Tools
- **Flexible Soundkit Publishing**: Upload standard ZIP archives up to 50 MB with structure validation, or link external cloud storage (Google Drive, Dropbox, OneDrive, Mega, MediaFire) for free kits.
- **Canvas Cover & Avatar Cropper**: Crop and frame square cover art and profile pictures directly in the browser.
- **Creator Dashboard**: Manage published releases, toggle public/hidden visibility, monitor private storage quotas, and track download analytics.
- **Upload Draft Autosave**: Automatically persists form input in `localStorage` so in-progress uploads survive accidental refreshes.

### 👤 Profiles & Authentication
- **Google OAuth Integration**: Instant sign-in via Supabase Auth with automatic profile seeding.
- **Protected Profile Persistence**: Custom user-defined display names, bios, usernames, social links (SoundCloud, Instagram, YouTube), and avatars are strictly preserved across logins and kit publications.
- **Community Networking**: Follow/unfollow producers and like soundkits with instant UI state updates.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Vanilla JavaScript (ES6+), HTML5, CSS3, Lucide Icons |
| **Routing** | Client-side Hash Routing (`#/`, `#/kit/:id`, `#/producers`, `#/dashboard`, `#/analyzer`) |
| **Backend / Database** | Supabase Postgres (Row Level Security enabled) |
| **Authentication** | Supabase Auth (Google OAuth) |
| **Storage** | Supabase Storage (`covers`, `demos`, `archives`) |
| **Audio DSP** | Web Audio API, Essentia.js (WASM), Web Workers |
| **Hosting & CDN** | Vercel (Global Edge Network) |

---

## Project Structure

```text
.
├── public/
│   └── index.html                # Unified static single-page application (UI, router, player, analyzer)
├── supabase-schema.sql           # Database tables, RLS policies, storage rules, and download RPCs
├── supabase-external-url-migration.sql # Migration for external cloud source links
├── supabase-profile-safety.sql   # Safe profile seeding function (ON CONFLICT DO NOTHING)
├── vercel.json                   # Vercel static routing configuration
└── package.json                  # Project metadata and local helper scripts
```

---

## Getting Started

### Prerequisites

- A modern web browser with JavaScript enabled.
- A [Supabase](https://supabase.com) project configured with Google OAuth enabled.

### Local Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AaronDaNoob/drumvault-beta.git
   cd drumvault-beta
   ```

2. **Configure Supabase Credentials**:
   Open `public/index.html` and verify your Supabase project URL and publishable anon key:
   ```javascript
   const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
   const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
   ```

3. **Run Database Migrations**:
   Run the following SQL files in your Supabase SQL Editor in order:
   - `supabase-schema.sql`
   - `supabase-external-url-migration.sql`
   - `supabase-profile-safety.sql`

4. **Serve Locally**:
   Run any static file server (such as Live Server, `http-server`, or Vite):
   ```bash
   npx serve public
   ```

---

## Database & Storage Security

> [!WARNING]
> DrumVault enforces strict server-side security to prevent unauthorized access to paid content.

- **Paid Kit Protection**: Storage RLS policies on the private `archives` bucket verify that signed URLs can *only* be generated if the kit is free (`price = 0`) or if the requester is the kit owner (`producer_id = auth.uid()`).
- **Secure Download RPCs**: The `record_kit_download_v2` database function rejects download logs and counter increments for paid items unless owned by the caller.

---

## Roadmap & Limitations

- [ ] Stripe / Lemon Squeezy integration for automated paid kit checkout and digital delivery.
- [ ] Resumable multipart uploads for large multi-gigabyte sound libraries.
- [ ] Automated malware scanning for uploaded ZIP archives.

---

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request for bug fixes or feature enhancements.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

[**Explore DrumVault Live**](https://drumvault-aaron.vercel.app/#/)

</div>
