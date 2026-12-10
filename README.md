# Quiz Hub

Quiz Hub is a lightweight browser-based quiz platform for practice, revision, and self-assessment. It uses plain HTML, CSS, and JavaScript, so it runs as a static site without a build pipeline or package installation.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Light and dark themes with saved preference
- Collapsible sidebar navigation
- Subject, year, and unit filters
- Single-selection year and subject filtering
- Color-coded subject tags
- Quiz cards with category, year, unit, and question-count information
- Optional question-order randomization
- Optional answer-option randomization with answer tracking preserved
- Progress percentage and question position indicator
- Per-quiz elapsed timer
- Keyboard navigation with arrow keys and Enter
- Previous and next question controls
- Selected, correct, and incorrect answer states
- Reveal-answer control
- Completion screen with score, correct-answer count, and time taken
- Performance dashboard grouped by subject
- Review mode for completed attempts and previous sessions
- Review snapshots that remain accurate after shuffling options
- Detailed answer review with selected and correct options highlighted
- Local persistence for theme, sidebar state, shuffle preferences, and quiz attempts
- Safe recovery when browser storage is unavailable or contains invalid data
- Mobile swipe gesture for closing the sidebar
- Discord contact link for feedback and issue reports
- Static hosting support for Vercel, Netlify, GitHub Pages, and similar platforms

## Run locally

Use a local web server so scripts and assets load correctly:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Project structure

```text
index.html              Main application, interface, and quiz logic
cvtt.js                 Additional quiz data loader
eca2.js                 Additional quiz data loader
iks-unit3.js            Additional quiz data
 discord-logo.svg       Discord invite icon
README.md               Project documentation
```

The application has no runtime dependency installation or build step. It can be edited and deployed as a static site.
