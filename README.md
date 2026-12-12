# Quiz Hub

Quiz Hub is a fast, responsive browser-based quiz platform built with vanilla HTML, CSS, and JavaScript. It runs entirely as a static site without any build pipeline, complex frameworks, or external package installation.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile with a collapsible sidebar and swipe-to-close gesture support.
- **Dark & Light Themes**: Seamless theme switching with saved user preference.
- **Advanced Filtering**: Filter quizzes by academic year (1st Year / 2nd Year), subject, and unit with single-selection convenience.
- **Color-Coded Badges**: Distinct visual badges for every subject.
- **Recent Quizzes Priority**: Newly added quizzes appear at the top of the list.
- **Randomization Options**: Toggle question ordering and option shuffling while keeping answer tracking perfectly synchronized.
- **Interactive Practice**: Elapsed quiz timers, progress indicators, keyboard navigation (Arrow keys and Enter), instant answer feedback, and Reveal Answer controls.
- **Review Mode**: Complete review history capturing shuffled question and option snapshots so correct and selected answers remain accurate.
- **Performance Dashboard**: Year-aware analytics, summary statistics banner, accuracy progress bars, and recent attempt sorting.
- **Real-Time Visitor Analytics**: Live visitor tracking and active online user counters powered by Supabase, complete with instantaneous presence cleanup on tab close or navigation away.
- **Static Hosting Ready**: Deploy instantly to Vercel, Netlify, GitHub Pages, or any static file server.

## Running Locally

Serve the repository with any local static web server:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Project Structure

```text
index.html              Main application, interface, and quiz logic
cvtt.js                 Complex Variables and Transform Techniques quiz loader
eca2.js                 Electric Circuit Analysis quiz loader
ECA_MCQ_all_units.json  Structured question data for ECA-2
iks-unit3.js            Indian Knowledge System Unit 3 data
discord-logo.svg        Discord community icon asset
README.md               Project documentation
```
