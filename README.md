# Quiz Hub

Quiz Hub is a lightweight browser-based quiz platform for practice, revision, and self-assessment. It uses plain HTML, CSS, and JavaScript, so it runs as a static site without a build pipeline or package installation.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Light and dark themes with the selected theme saved locally
- Collapsible sidebar navigation
- Subject and unit filters
- Quiz cards with subject, unit, and question-count information
- Optional question-order randomization
- Optional answer-option randomization with correct-answer tracking preserved
- Progress percentage and question position indicator
- Per-quiz elapsed timer
- Keyboard navigation with Left, Right, Up, Down, and Enter keys
- Previous and next question controls
- Answer selection with selected, correct, and incorrect visual states
- Reveal Answer control
- Optional question explanations
- Completion screen with score, correct-answer count, and time taken
- Performance dashboard grouped by subject
- Review mode for completed attempts
- Review navigation across quizzes and previous attempts
- Detailed answer review with correct and incorrect options highlighted
- Local persistence for theme, sidebar state, shuffle preferences, and quiz attempts
- Safe recovery when browser storage is unavailable or contains invalid data
- Mobile swipe gesture for closing the sidebar
- Discord contact link for reporting mistakes and requesting quizzes
- Static hosting support for Vercel, Netlify, GitHub Pages, and similar platforms

## Quiz content

The app contains the IKS question banks for all three units:

- Unit I: 100 questions
- Unit II: 100 questions
- Unit III: 90 questions

Each question includes four options and a numeric answer key. Unit III is maintained in `iks-unit3.js`; Units I and II are embedded in `index.html`.

The app also supports quiz metadata such as subjects, units, categories, difficulty, descriptions, versions, IDs, and tags. Current tags cover areas including chemistry, biology, mathematics, environmental studies, human values, engineering, Kannada, social and cultural studies, literature, languages, ethics, architecture, folk art, and performing arts.

## Run locally

Use a local web server so the linked quiz data and assets load correctly:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Project structure

```text
index.html        Main application, interface, and quiz logic
iks-unit3.js     Unit III question bank and metadata
discord-logo.svg  Discord invite icon
README.md         Project documentation
```

There are no unnecessary runtime dependencies. The repository contains only the files required by the application and its documentation.

## Editing questions

Questions use plain JavaScript objects with text, four options, a zero-based `correct` answer index, and optional metadata. After editing question data, validate the JavaScript syntax and verify the question count before deployment.
