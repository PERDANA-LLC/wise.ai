# Wise AI web app (SaaS, v0.1)

Started 2026-12-18 at Thomas's request. Next.js 16 (App Router, TypeScript). Storage: Postgres when `DATABASE_URL` is set (for Vercel), otherwise Node's built-in SQLite file (local use). Hosting choice: Vercel (Thomas, 2026-12-18).

## What works now

- **Accounts:** sign up (name, email, password, track), log in, log out. Passwords hashed with scrypt; 30-day session cookie.
- **Home, Tracks A-D, Level 0-6 ladder, Lessons list, Lesson reader** (section outline, tables, quotes, links between lessons), **Lesson plan**.
- **Quizzes:** type an answer, show the answer, mark yourself. Logged-in learners get their best score saved.
- **Dashboard:** lessons finished, current level, plan, "up next", lessons for your track, change track.
- **Pricing:** the suggested plans, marked "beta, not on sale". All lessons are open during beta.
- Lessons are read from ../Lessons/*.md on each request (5-second cache). A new lesson file appears without code changes. "Notes for Thomas" sections are hidden from learners. Same file format as the Wise AI Mac app.

## Run it on this Mac

```bash
npm install
npm run build
npm start
```

Then open http://localhost:3100. (`npm run dev` for live editing.) The database is `data/wise.db` (not in git). A local test account is in `data/test-account.txt`.

Settings (optional): `DATABASE_URL` (Postgres; empty = local SQLite), `WISE_CONTENT_DIR` (folder holding Lessons/ and Lesson-Plan.md), `WISE_DATA_DIR` (SQLite folder, default `./data`).

Lessons: before every build or dev start, `scripts/copy-content.mjs` copies ../Lessons and ../Lesson-Plan.md into `./content` (not in git), and the app ships that folder. The Lessons folder stays the one master copy.

## Deploy to Vercel

The public repo is https://github.com/PERDANA-LLC/wise.ai (web app, lessons and lesson plan only).

1. In Vercel: Add New > Project > import PERDANA-LLC/wise.ai.
2. Root Directory: `web`. Keep "Include files outside the root directory in the Build Step" on (the build copies ../Lessons). Framework: Next.js.
3. Storage: Create Database > Neon (Postgres, free plan), connected to the project. It adds `DATABASE_URL`. Tables are created on first use.
4. Deploy. The site gets a *.vercel.app address; add a domain under Settings > Domains.
5. Lesson changes: edit the master lessons, publish to the public repo, and Vercel rebuilds on each push.

## Not built yet (before a public launch)

1. Deploy on Vercel with Neon Postgres (code ready, steps above) and a domain.
2. Payments: Stripe Checkout and customer portal for Plus, Small Business and Church plans; one-click cancel and a renewal reminder.
3. Email: verify email, password reset, renewal reminders.
4. Practice box with a real AI (Gemini API) with a daily limit and safety rules; Track D warning that AI answers about the Bible must be checked in the KJV.
5. Certificates at each level; teacher and facility dashboard; team and church accounts; Track B printable/offline package.
6. Privacy policy and terms.

Screenshots: screenshots/web-home.png, web-lesson.png, web-ladder.png.
