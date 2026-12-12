<div align="center">

  # 🚀 Quiz Hub
  
  *A lightning-fast, zero-dependency browser-based quiz platform for focused academic revision and self-assessment.*

  <p>
    <img src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square" alt="License">
    <img src="https://img.shields.io/badge/version-1.0.0-success.svg?style=flat-square" alt="Version">
    <img src="https://img.shields.io/badge/tech-HTML5%20%7C%20CSS3%20%7C%20JS-orange.svg?style=flat-square" alt="Tech Stack">
    <img src="https://img.shields.io/badge/status-active-brightgreen.svg?style=flat-square" alt="Status">
  </p>

</div>

---

## 🎯 About

**Quiz Hub** is a streamlined, client-side web application designed to help students and learners practice and revise course material efficiently. Built entirely with vanilla HTML, CSS, and JavaScript, it requires zero build steps, bundlers, or package installations, ensuring it can be launched instantly anywhere.

---

## 📸 Demo & Preview

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot-light.png">
    <img src="./docs/screenshot.png" alt="Quiz Hub Interface Preview" width="100%">
  </picture>
  <p><em>TODO: Add screenshot or GIF to <code>./docs/screenshot.png</code></em></p>
</div>

---

## 🗂️ Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Architecture](#-project-architecture)
- [Data Flow & Mermaid Architecture](#-data-flow--mermaid-architecture)
- [Roadmap & Known Limitations](#-roadmap--known-limitations)
- [Contributing](#-contributing)
- [License & Credits](#-license--credits)

---

## ✨ Features

- **Responsive Mobile Layout**: Optimized for all screen sizes featuring a collapsible sidebar and swipe-to-close touch gesture.
- **Dynamic Theme Engine**: Light and dark mode support with instant persistence in local storage.
- **Advanced Filtering**: Single-select academic year filters (1st Year / 2nd Year), subjects, and individual units.
- **Shuffle-Smart Practice**: Optional question randomization and answer-option shuffling that maintain absolute answer integrity.
- **Robust Review Mode**: Saves precise attempt snapshots of shuffled option sequences so correct and selected answers review accurately.
- **Performance Analytics**: Year-aware dashboard tracking overall accuracy, completion rates, practice duration, and recent attempt sorting.
- **Real-Time Presence**: Integrated visitor analytics and active online user counters powered by Supabase with instant presence cleanup on tab close or navigation away.
- **Keyboard Navigation**: Use arrow keys to navigate questions and options, and Enter/Right-arrow to submit or proceed.

---

## 🛠️ Tech Stack

<div align="center">

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic markup and structure |
| **CSS3** | Modern styling, variables, flexbox, and grid layouts |
| **JavaScript (ES6+)** | Core application logic, quiz runner, and state persistence |
| **Supabase** | Real-time visitor analytics and active session counters |

</div>

---

## 🚀 Getting Started

### Prerequisites

You only need a modern web browser and Python (or any static web server of your choice) to serve the files locally.

### Installation & Usage

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AaronDaNoob/quizhubbeta.git
   cd quizhubbeta
   ```

2. **Run a local development server:**
   ```bash
   python -m http.server 8000
   ```

3. **Open in your browser:**
   Navigate to `http://localhost:8000`.

---

## 📂 Project Architecture

```text
quizhubbeta/
├── index.html              # Core application layout, interface styles, and router logic
├── cvtt.js                 # Complex Variables and Transform Techniques question bank
├── eca2.js                 # Electric Circuit Analysis quiz loader and structured data
├── iks-unit3.js            # Indian Knowledge System Unit 3 question bank
├── discord-logo.svg        # Discord community SVG icon
└── README.md               # Project documentation
```

---

## 📊 Data Flow & Architecture

```mermaid
graph TD
    A[Browser Client] -->|Loads Static Assets| B[index.html]
    B -->|Initializes Quizzes| C[cvtt.js / eca2.js / iks-unit3.js]
    B -->|Reads/Writes Attempt History| D[(localStorage)]
    B -->|Syncs Presence & Metrics| E[Supabase Backend]
    
    subgraph Client Application
        B
        C
        D
    end
    
    subgraph Cloud Services
        E
    end
```

---

## 🗺️ Roadmap & Limitations

- **Offline Support**: Planned ServiceWorker integration for complete offline practice.
- **Cloud Progress Syncing**: Optional cloud account linking to synchronize performance history across devices.
- **Limitation**: As a static client-side application, custom quiz authoring requires updating JSON data modules directly.

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome! 

1. Fork the project (`https://github.com/AaronDaNoob/quizhubbeta/fork`)
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License & Credits

Distributed under the **MIT License**. See `LICENSE` for more information.

> [!TIP]
> If you encounter any bugs or want to request a new subject quiz, join our [Discord community](https://discord.gg/yourinvite) or open a GitHub issue.
