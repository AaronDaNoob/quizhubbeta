<div align="center">

# QuizHub Beta

**A complete, feature-rich quiz management and learning system.**

[Launch App](https://quizhubbeta.vercel.app)

</div>

---

## Overview

QuizHub Beta is an interactive web-based quiz and assessment platform built for students and educators. It provides structured quiz banks, real-time feedback, shuffled options, review rendering, and dynamic question generation.

## Features

- **Interactive Quiz Engine**: Smooth navigation through questions with instant feedback and scoring.
- **Robust Question Banks**: Extensive modular quizzes (`quizzes.json`, `quiz-data.js`, `quiz-bank.js`, and unit-specific modules like IKS Unit 3).
- **Advanced Review Mode**: Detailed review rendering with correct answers and shuffled option support.
- **Python Utility Scripts**: Automated tooling for generating and formatting quiz content (`makefunc.py`, `makeiks2.py`).
- **Vercel Ready**: Static and API-ready deployment configuration.

## Project Structure

```text
quizhubbeta-main/
├── index.html         # Main application UI and quiz runner
├── quizzes.json       # Core quiz dataset
├── quiz-data.js       # Structured quiz data
├── quiz-bank.js       # Question bank modules
├── iks-unit3.js       # IKS Unit 3 specialized module
├── extracted.js       # Data extraction utilities
└── *.py               # Quiz data formatting scripts
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/AaronDaNoob/quizhubbeta.git
   cd quizhubbeta
   ```

2. Open `quizhubbeta-main/index.html` in your browser or serve locally using any static file server (e.g., `npx serve quizhubbeta-main`).

---

<div align="center">
Built for seamless learning and assessment.
</div>
