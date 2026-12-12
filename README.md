<div align="center">

# QuizHub Beta

**A high-performance, feature-rich quiz management and intelligent learning system designed for university and competitive exam preparation.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/version-2.0.0-emerald.svg?style=flat-square)](https://github.com/AaronDaNoob/quizhubbeta)
[![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Vercel-orange.svg?style=flat-square)](https://quizhubbeta.vercel.app)
[![Build Status](https://img.shields.io/badge/build-passing-success.svg?style=flat-square)](https://github.com/AaronDaNoob/quizhubbeta)

[Live Demo](https://quizhubbeta.vercel.app) · [Report Bug](https://github.com/AaronDaNoob/quizhubbeta/issues) · [Request Feature](https://github.com/AaronDaNoob/quizhubbeta/issues)

</div>

---

## Overview

**QuizHub Beta** is a lightweight, responsive web-based testing platform built to streamline self-assessment and mock examinations for computer-based university tests. It features robust question banks, randomized option shuffling, instant score feedback, and comprehensive review modes—all packed into a lightning-fast single-page interface.

> [!TIP]
> QuizHub Beta is fully optimized for mobile and desktop browsers, allowing students to practice on the go with zero installation overhead.

---

## Screenshot / Demo

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshot-light.png">
  <img src="./docs/screenshot-light.png" alt="QuizHub Beta Interface Preview" width="100%" style="border-radius: 8px; border: 1px solid var(--border-color, #eaeaea);">
</picture>
<sub>*Interactive Quiz Session & Real-Time Analytics Dashboard (Placeholder: add screenshot to `./docs/`)*</sub>
</div>

---

## Key Features

- **Interactive Quiz Engine**: Fluid question navigation with instant correctness verification, progress tracking, and score summaries.
- **Modular Question Banks**: Comprehensive datasets including core quizzes (`quizzes.json`), structured JS data modules, and specialized unit test banks (e.g., IKS Unit 3).
- **Smart Randomization**: Dynamic option shuffling and answer validation to prevent memorization bias during repeated practice.
- **Advanced Review Mode**: Post-quiz breakdown displaying correct answers, user selections, and detailed rationales.
- **Python Data Tooling**: Automated helper scripts (`makefunc.py`, `makeiks2.py`) for parsing and formatting raw question dumps into structured JSON/JS data sets.
- **Instant Deployment**: Zero-config static deployment ready for Vercel, Netlify, or GitHub Pages.

---

## Architecture & Flow

```mermaid
graph TD
    A[User / Student] -->|Selects Module| B(Quiz Engine Frontend)
    B -->|Fetches Dataset| C{Data Source}
    C -->|quizzes.json| D[Core Question Bank]
    C -->|quiz-data.js / iks-unit3.js| E[Specialized Unit Bank]
    B -->|Processes Answers| F[Real-time Scoring & Validation]
    F -->|Generates Report| G[Advanced Review & Analytics]
```

---

## Tech Stack

<div align="center">

| Technology | Purpose | Badge |
| :--- | :--- | :--- |
| **HTML5 / CSS3** | Structure & Responsive Styling | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) |
| **JavaScript (ES6+)** | Dynamic Quiz Logic & State | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| **Python 3** | Data Extraction & Generation Tooling | ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) |
| **Vercel** | Edge Hosting & Continuous Deployment | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

</div>

---

## Getting Started

### Prerequisites

Ensure you have a modern web browser or a local static file server (such as Python or Node.js) installed.

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AaronDaNoob/quizhubbeta.git
   cd quizhubbeta
   ```

2. **Navigate to the application directory:**
   ```bash
   cd quizhubbeta-main
   ```

3. **Run locally using Python or Node.js:**
   - **Using Python:**
     ```bash
     python -m http.server 8000
     ```
   - **Using Node (`npx serve`):**
     ```bash
     npx serve .
     ```

4. **Open your browser:**
   Navigate to `http://localhost:8000` (or the port specified by your local server).

---

## Project Structure

```text
quizhubbeta/
├── quizhubbeta-main/
│   ├── index.html         # Core quiz runner and UI interface
│   ├── quizzes.json       # Master JSON dataset of MCQs
│   ├── quiz-data.js       # Structured JavaScript quiz arrays
│   ├── quiz-bank.js       # Supplementary question banks
│   ├── iks-unit3.js       # Specialized Indian Knowledge Systems Unit 3 module
│   ├── extracted.js       # Extracted parsing utilities
│   ├── makefunc.py        # Python script for formatting quiz functions
│   ├── makeiks2.py        # Python script for generating IKS module data
│   └── *.txt              # Raw text dumps for question ingestion
├── docs/                  # Assets, screenshots, and documentation
└── README.md              # Project documentation
```

---

## Data Format Example

New quizzes can be added easily via `quizzes.json` or JS data modules:

```json
[
  {
    "id": 1,
    "question": "What is the time complexity of binary search?",
    "options": ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    "answer": "O(log n)"
  }
]
```

---

## Roadmap & Limitations

- [x] Core MCQ testing engine & instant feedback
- [x] Multi-source question bank integration (`.json`, `.js`)
- [x] Python data ingestion scripts
- [ ] User authentication & cloud score synchronization
- [ ] Timed exam mode with leaderboards

---

## Contributing

Contributions, bug reports, and feature requests are welcome! Feel free to check out the [issues page](https://github.com/AaronDaNoob/quizhubbeta/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

**Built by [AaronDaNoob](https://github.com/AaronDaNoob)**

</div>
