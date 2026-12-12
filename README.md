# Quiz Hub

Quiz Hub is a lightweight, responsive browser-based quiz platform for practice, revision, and self-assessment. Built with plain HTML, CSS, and JavaScript, it runs as a static site without any build pipeline or package installation.

## Features

- Responsive desktop, tablet, and mobile layout with a collapsible sidebar and swipe-to-close gesture
- Light and dark themes with saved user preference
- Academic year filter (1st Year / 2nd Year) and dynamic single-select subject and unit filters
- Color-coded subject badges (including Cyan for CVTT and Green for ECA-2)
- Quiz cards displaying category, year, unit, and question-count details
- Factchecked question banks with verified answer keys (including ECA-2) and appropriate review notes
- Recently added quizzes prioritized at the top of the available quizzes list
- Real-time visitor tracking and active online user counter synced via Supabase (appending live visits to the baseline and instantly removing presence on tab close/unload)
- Optional question randomization and option shuffling with accurate answer tracking preserved
- Progress indicator, elapsed timer, and keyboard navigation (arrow keys and Enter)
- Answer selection with immediate visual states and Reveal Answer control
- Completion screen with score breakdown and time taken
- Performance dashboard filtered by selected academic year
- Review mode capturing snapshots of shuffled questions and options for accurate review
- Local browser storage for theme, sidebar state, preferences, and quiz history
- Discord community link for feedback and bug reports
- Static hosting compatibility (Vercel, Netlify, GitHub Pages, etc.)

## Run locally

Serve the repository with a local web server:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Project structure

```text
index.html              Main application, interface, and quiz logic
cvtt.js                 Complex Variables and Transform Techniques quiz data
eca2.js                 Electric Circuit Analysis quiz data and bundled source
iks-unit3.js            Indian Knowledge System Unit 3 data
 discord-logo.svg       Discord icon asset
README.md               Project documentation
```
