# FutureGenesis — Pawan's Developer Portfolio

A responsive, terminal-inspired portfolio and a small collection of browser-based projects built with HTML, CSS, and vanilla JavaScript.

## Projects

| Project | What it does | Source |
|---|---|---|
| **FocusFlow** | Pomodoro focus timer with focus/break modes and session count | [Open folder](projects/focus-timer/) |
| **Pennywise** | Expense tracker with categories, totals, and browser storage | [Open folder](projects/expense-tracker/) |
| **TypeSprint** | 30-second typing test with WPM and accuracy scoring | [Open folder](projects/typing-speed/) |
| **EvalForge** | AI evaluation lab with reusable test cases, OpenAI-powered generation and grading suggestions, dashboards, and JSONL/CSV exports | [Open folder](projects/evalforge/) |
| **Portfolio** | Responsive personal portfolio with terminal-inspired design | [Open homepage](index.html) |

## Run a project locally

1. Clone or download this repository.
2. Open the chosen project's `index.html` in a modern browser.
3. No build step or package installation is required.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. GitHub will publish the portfolio and the apps in their project folders.

## Tech used

EvalForge uses browser localStorage and downloadable JSONL/CSV exports. Its rubric is human-scored; it does not call a model or claim automated safety verification.

- Semantic HTML
- CSS (responsive layouts, custom styling)
- Vanilla JavaScript (DOM, timers, browser local storage)

## Notes

- Pennywise stores expense entries locally in the visitor's browser; it does not send them to a server.
- FocusFlow and TypeSprint run entirely in the browser.
- This is a learning portfolio. Features and projects will evolve over time.

---

Built by Pawan — learning by making useful things.