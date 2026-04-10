# AI Mock Interview Platform

An interview preparation web app with:
- Supabase auth and database
- coding problem practice
- mock interview flow (MCQ + voice)
- analytics and leaderboard views

## Tech Stack

- Next.js (App Router)
- TypeScript + Tailwind CSS
- Supabase (Auth + Postgres)
- Monaco editor
- Optional Piston integration for code execution

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
GEMINI_API_KEY=OPTIONAL
# Optional: only needed if you want Run/Submit in code editor
NEXT_PUBLIC_PISTON_URL=http://localhost:2000/api/v2
```

3. Run:

```bash
npm run dev
```

App runs on [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Deployment Notes

- Core app (auth, dashboard, problems, interviews, analytics) works without Piston.
- If Piston is not configured, code execution endpoint returns a clear `503` message.
- For production deployment steps, use `DEPLOYMENT_GUIDE.md`.
