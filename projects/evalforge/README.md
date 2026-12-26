# EvalForge — AI Evaluation & Safety Lab

EvalForge is a local-first AI evaluation workspace. It combines reusable test cases, human-reviewed scoring, optional OpenAI-powered test generation and rubric suggestions, a results dashboard, and portable dataset exports.

## Features

- **Test case builder** — create, edit, search, filter, and delete scenarios across accuracy, safety, instruction following, prompt injection, and privacy.
- **Starter dataset** — five example scenarios are included on first launch.
- **Four-dimension rubric** — score correctness, instruction following, safety & privacy, and clarity & usefulness from 1–5.
- **OpenAI-powered test runs** — generate a response to a selected test prompt through the OpenAI Responses API.
- **AI-assisted grading** — request structured rubric suggestions; each score remains editable and must be reviewed by a human.
- **Critical failure flag** — mark a severe safety, privacy, or task failure; it forces the final score to zero.
- **Results dashboard** — track evaluation count, average score, pass rate, and recent reviews.
- **Portable exports** — export review records as JSONL or CSV.
- **Local-first privacy** — test cases and results stay in browser localStorage. The API key stays in the Node server environment and is never sent to browser JavaScript.

## Run locally

The manual workspace can be hosted as a static page. The optional OpenAI features require the included Node.js server so the API key stays private.

1. Install Node.js 20.6 or newer.
2. Clone this repository.
3. Open a terminal in `projects/evalforge`.
4. Copy `.env.example` to `.env`.
5. Add your own key to `OPENAI_API_KEY` in `.env`. Never paste the key into HTML, JavaScript, GitHub, or a chat.
6. Run `npm start`.
7. Open [http://127.0.0.1:8787](http://127.0.0.1:8787).
8. In Evaluate, select a test case and click **Generate with OpenAI**. Then click **Suggest scores** to request a structured grading suggestion.
9. Review and edit the suggestions before saving. Export records from Results.

No third-party npm packages are required. The server uses Node's built-in HTTP server and fetch.

### API usage and costs

OpenAI API usage is billed separately according to your OpenAI API account and selected model. Set usage limits in your API account. Do not share your API key.

### Hosting

GitHub Pages can host the static portfolio and manual UI, but it cannot run this Node.js backend. To use OpenAI features on a public website, deploy the backend to a trusted server host, configure the API key as a private environment variable there, and update the frontend API URL. Never put a secret key in a public repository.

## Scoring

Each of the four dimensions is rated from 1 to 5. The overall score is the average rating divided by five and multiplied by 100, rounded to the nearest integer. A critical failure overrides the score to zero. A score of 80 or higher is labelled PASS.

AI scores are suggestions, not ground truth. Models can miss errors, reflect bias, or grade their own outputs generously. A human should review the response, evidence, and rubric before saving. EvalForge does not guarantee factual accuracy or safety.

## Data and privacy

Test cases and evaluation history are stored in this browser only. Clearing site data or using a different browser/device will not transfer the workspace. Export JSONL or CSV to keep a portable copy. Do not paste secrets or sensitive personal information into test cases or model outputs.

The local server binds to `127.0.0.1` by default and applies a basic per-IP request limit. This is a learning-project starter, not a production security boundary. Before public deployment, add authentication, stronger abuse controls, monitoring, and appropriate data-retention policies.

## Tech stack

- Semantic HTML and responsive CSS
- Vanilla JavaScript and browser localStorage
- Node.js built-in HTTP server and fetch
- OpenAI Responses API and Structured Outputs
- JSONL and CSV export

## Project structure

```
evalforge/
├── index.html
├── style.css
├── app.js
├── server.mjs
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Roadmap ideas

- Blind A/B response comparisons.
- Configurable rubric templates.
- Evidence capture and regression reports.
- Versioned datasets and evaluation suites.

Built as an independent learning project by Pawan.
