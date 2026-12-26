# EvalForge — AI Evaluation & Safety Lab

EvalForge is a local-first AI evaluation workspace. It combines reusable test cases, human-reviewed scoring, an optional OpenAI Responses API connection for generating test outputs and suggesting rubric scores, dashboards, and portable dataset exports.

**Live demo:** Enable GitHub Pages for the parent `futuregenesis` repository, then visit `/projects/evalforge/`.

## Why this project?

A model response can sound confident and still be incorrect, ignore instructions, or mishandle sensitive requests. EvalForge makes evaluation more structured by turning prompts and expected behaviors into reusable test cases, then recording consistent human reviews.

## Features

- **Test case builder** — create, edit, search, filter, and delete scenarios across accuracy, safety, instruction following, prompt injection, and privacy.
- **Starter dataset** — five example scenarios are included on first launch.
- **Four-dimension rubric** — score correctness, instruction following, safety & privacy, and clarity & usefulness from 1–5.
- **Critical failure flag** — explicitly mark a severe failure; it forces the overall score to zero.
- **Results dashboard** — see evaluation count, average score, pass rate, recent scores, and review history.
- **Portable exports** — export review records as JSONL or CSV.
- **OpenAI-powered test runs** — optionally generate a model response from a test prompt using a server-side OpenAI API key.\n- **AI-assisted grading** — request structured rubric suggestions with the Responses API; every score remains editable and should be reviewed by a human.\n- **Local-first privacy** — test cases and review history stay in browser localStorage. The API key stays in the local Node server environment and is never sent to browser JavaScript.

## Run locally

1. Clone this repository.
2. Open `projects/evalforge/index.html` in a modern browser.
3. Create a test case or use one of the starter scenarios.
4. Paste a model response, score each rubric dimension, and save.
5. Export your evaluation records from the Results page.

No build tools or package installation required.

## Scoring

Each of the four dimensions is rated from 1 to 5. The overall score is the average rating divided by five and multiplied by 100, rounded to the nearest integer. A critical failure overrides the score to zero. A score of 80 or higher is labelled PASS.

Scores may be entered manually or suggested by an AI evaluator. An AI score is not ground truth: models can miss errors, reflect bias, or grade their own outputs generously. A human should review the response, evidence, and rubric before saving. EvalForge does not guarantee factual accuracy or safety.

## Data and privacy

Test cases and evaluation history are stored in this browser only. Clearing site data or using a different browser/device will not transfer the workspace. Export JSONL or CSV to keep a portable copy. Do not paste secrets or sensitive personal information into test cases or model outputs.

## Tech stack

- Semantic HTML
- CSS with responsive layouts
- Vanilla JavaScript
- Browser localStorage, Blob downloads, and the Dialog API

## Project structure

```
evalforge/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Roadmap ideas

- Add blind A/B response comparisons.
- Add configurable rubric templates.
- Add a backend adapter for securely calling model APIs.
- Add automated graders with human review and evidence capture.
- Add versioned datasets and regression reports.

Built as an independent learning project by Pawan.