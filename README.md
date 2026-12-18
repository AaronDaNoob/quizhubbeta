<div align="center">

# QuizHub Beta

<img src="./docs/logo.png" alt="QuizHub Logo" width="120" height="120" style="border-radius: 50%; margin-bottom: 12px;">

A high-performance, web-based interactive quiz and assessment platform featuring dynamic question banks, automated content generation tools, and real-time scoring analytics.

[![License: MIT](https://img.shields.io/badge/License-MIT-00C2D9?style=flat-square)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0--beta-FF5500?style=flat-square)](https://github.com/AaronDaNoob/quizhubbeta)
[![Status](https://img.shields.io/badge/status-active-00FF87?style=flat-square)](https://github.com/AaronDaNoob/quizhubbeta)
[![Platform](https://img.shields.io/badge/platform-web-AA66FF?style=flat-square)](https://quizhubbeta.vercel.app)

[**Explore Live Demo**](https://quizhubbeta.vercel.app) · [**Report Bug**](https://github.com/AaronDaNoob/quizhubbeta/issues) · [**Request Feature**](https://github.com/AaronDaNoob/quizhubbeta/issues)

</div>

---

## Table of Contents

- [About The Project](#about-the-project)
- [Preview](#preview)
- [Architecture Flow](#architecture-flow)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Roadmap & Limitations](#roadmap--limitations)
- [Contributing](#contributing)
- [License](#license)
- [Contact & Credits](#contact--credits)

---

## About The Project

QuizHub Beta is engineered to provide students and educators with a lightning-fast, distraction-free environment for interactive testing and knowledge retention. Designed with an ultra-clean utility aesthetic inspired by modern productivity tools, it supports multi-subject question modules, shuffle-enabled reviews, instant performance feedback, and automated python-based ingestion scripts for rapid quiz authoring.

> [!NOTE]
> QuizHub Beta is fully optimized for mobile and desktop viewports, ensuring seamless study sessions across all devices.

---

## Preview

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot-light.png">
  <img src="./docs/screenshot.png" alt="QuizHub Beta Interface Preview" width="100%" style="border-radius: 8px; border: 1px solid #30343A;">
</picture>

*<sub>Suggested asset: Place screenshot at `./docs/screenshot.png` (1280x800 recommended).</sub>*

</div>

---

## Architecture Flow

The following diagram illustrates how QuizHub Beta processes user sessions, quiz bank queries, and dynamic scoring feedback:

```mermaid
graph TD
    A[Client / Browser UI] -->|Selects Module| B(quizhubbeta-main/index.html)
    B -->|Fetches Datasets| C{Data Source}
    C -->|Core Dataset| D[quizzes.json / quiz-data.js]
    C -->|Specialized Units| E[iks-unit3.js / quiz-bank.js]
    B -->|Calculates Score| F[Real-time Feedback Engine]
    F -->|Renders Results| A
```

---

## Key Features

- **Interactive Quiz Engine**: Smooth, latency-free question progression with immediate validation and detailed explanations.
- **Extensible Question Banks**: Modular datasets supporting JSON and JavaScript payloads for diverse academic and technical domains.
- **Advanced Review Mode**: Comprehensive post-quiz breakdown allowing users to inspect correct answers, erroneous choices, and flagged items.
- **Python Data Toolchain**: Automated build scripts (`makefunc.py`, `makeiks2.py`) to parse, clean, and format raw question files into production-ready datasets.
- **Zero-Dependency Frontend**: Lightweight vanilla JavaScript architecture ensuring instant load times and robust offline capability.

---

## Tech Stack

<div align="center">

| Technology | Purpose | Badge |
| :--- | :--- | :--- |
| **HTML5 / CSS3** | Layout & Responsive Styling | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) |
| **JavaScript (ES6+)** | Core App Logic & State Management | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| **Python 3** | Data Processing & Ingestion Scripts | ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) |
| **Vercel** | Edge Hosting & Deployment | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

</div>

---

## Project Structure

```text
quizhub/
├── docs/                      # Documentation assets and screenshots
├── quizhubbeta-main/          # Core web application source
│   ├── index.html             # Main application entry point & UI renderer
│   ├── quizzes.json           # Primary structured quiz dataset
│   ├── quiz-data.js           # Supplementary quiz object models
│   ├── quiz-bank.js           # Extended question bank collections
│   ├── iks-unit3.js           # Specialized domain module (IKS Unit 3)
│   ├── extracted.js           # Parsed data snippets and helper utilities
│   ├── makefunc.py            # Python script for generating function datasets
│   └── makeiks2.py            # Python script for formatting IKS unit content
├── .gitignore                 # Git ignore patterns
└── README.md                  # Project documentation
```

---

## Getting Started

### Prerequisites

To run or modify QuizHub locally, ensure you have the following installed:
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (optional, required only for running data generation scripts)
- Any static local server (e.g., Node.js `serve`, Python `http.server`, or VS Code Live Server)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AaronDaNoob/quizhubbeta.git
   cd quizhubbeta
   ```

2. Navigate to the application directory:
   ```bash
   cd quizhubbeta-main
   ```

3. Open `index.html` directly in your browser, or start a local development server:
   ```bash
   # Using Python 3
   python -m http.server 3000

   # Using Node.js npx
   npx serve .
   ```

---

## Usage Guide

### Running Data Generation Scripts
If you are updating question banks or processing raw source files into JSON datasets, use the provided Python toolchain:

```bash
python makefunc.py
python makeiks2.py
```

> [!TIP]
> Ensure input text files (`kannada2.txt`, `iks2func.txt`) are present in the working directory before executing ingestion scripts.

---

## Roadmap & Limitations

- Core quiz runner and interactive scoring interface
- Multi-format dataset ingestion (`.json`, `.js`, `.py`)
- User authentication and cloud score persistence
- Comprehensive analytics dashboard for educators
- Timed test mode with countdown alerts

> [!WARNING]
> Because QuizHub Beta relies primarily on client-side state management, refreshing mid-quiz will reset current session progress. Cloud persistence is slated for v1.1.

---

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

## Current Project Focus

QuizHub Beta combines a lightweight browser quiz runner with maintainable question-bank tooling, making it practical for fast study sessions and rapid academic content updates.

## Quick Start Challenge

Pick a subject, launch a timed quiz, then use review mode to turn every missed answer into a focused study target. QuizHub is designed for short repeat sessions rather than one-off tests.

## Contact & Credits

- **Repository**: [https://github.com/AaronDaNoob/quizhubbeta](https://github.com/AaronDaNoob/quizhubbeta)
- **Live Application**: [https://quizhubbeta.vercel.app](https://quizhubbeta.vercel.app)
- **Maintainer**: [@AaronDaNoob](https://github.com/AaronDaNoob)

<div align="center">

*Built with precision for seamless learning and assessment.*

</div>
