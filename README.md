# Wise AI

Learn to use AI safely and well. Wise AI teaches judgment first (what AI is, what it gets wrong, how to check it, how to stay safe), then real tasks for your own life, in plain words and short lessons.

Four tracks, one lesson engine, Levels 0 to 6:

- **A. Personal:** adults new to AI.
- **B. GED level:** adult education and GED students, including people in jail or prison and people coming home.
- **C. Small Business:** owners and staff.
- **D. Christian:** adult evangelical Christians, KJV only. Every verse is checked against the King James text, and AI is never the final word on Scripture.

The lessons come from Thomas Perdana's own webinars and talks.

## What is here

- `Lessons/`: the lessons, one Markdown file each, with a quiz and answer key.
- `Lesson-Plan.md`: the lesson plan structure.
- `web/`: the Wise AI web app (Next.js). It reads the lessons above. See `web/README.md` to run or deploy it.
- `docs/`: the GitHub Pages version (a static site made from the same lessons; no accounts, progress is kept in the visitor's browser). Live at https://perdana-llc.github.io/wise.ai/.

## Run the web app

```bash
cd web
npm install
npm run build
npm start
```

Open http://localhost:3100. With no `DATABASE_URL` it stores accounts and progress in a local SQLite file; set `DATABASE_URL` to a Postgres database for hosting (Vercel with Neon).

## Deploy on Vercel

Import this repo in Vercel, set the Root Directory to `web`, keep "Include files outside the root directory in the Build Step" on, add a Neon Postgres database (it sets `DATABASE_URL`), and deploy.

## GitHub Pages version

The static site in `docs/` is built from `Lessons/` and `Lesson-Plan.md`. After you add or change a lesson, rebuild it and commit `docs/`:

```bash
cd web
npm install
npm run pages
```

GitHub Pages serves the `main` branch, `/docs` folder.
