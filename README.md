# Quiz Hub

Quiz Hub is a fast, responsive quiz interface designed for focused practice and self-assessment. It is built with vanilla HTML, CSS, and JavaScript, making it easy to run, customize, and deploy without a framework or build system.

## Highlights

- Clean responsive layout for desktop, tablet, and mobile screens
- Light and dark themes with saved preferences
- Collapsible sidebar with mobile swipe support
- Academic-year, subject, and unit filtering
- Single-select filters that keep the quiz list organized
- Color-coded subject badges
- Recently added quizzes shown first
- Optional question randomization and answer-option shuffling
- Shuffle-aware answer checking and review snapshots
- Progress tracking and elapsed quiz timer
- Keyboard navigation with arrow keys and Enter
- Clear selected, correct, incorrect, and revealed-answer states
- Completion summary with score, accuracy, and time taken
- Performance dashboard with year-aware statistics
- Accuracy progress bars and recently attempted subjects first
- Review history stored locally in the browser
- Live visitor and online-user indicators through Supabase
- Presence cleanup when a tab is hidden or closed
- Graceful fallback behavior when storage or network services are unavailable
- Feedback and community link through Discord

## Getting started

Run the project with any local static server. For example:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Deployment

Quiz Hub can be deployed directly to any static hosting provider, including:

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages
- Any server capable of serving static files

## Project structure

```text
index.html        Application layout, styles, and interface logic
cvtt.js           Quiz loader
eca2.js           Quiz loader and structured data integration
iks-unit3.js      Quiz loader
README.md         Project documentation
```

## Design goals

Quiz Hub keeps the interface lightweight and practical: minimal setup, clear feedback, responsive controls, reliable attempt history, and a review experience that remains accurate even when options are shuffled.
