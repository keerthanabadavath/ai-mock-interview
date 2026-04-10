# Deployment Guide (Fastest Path)

This guide deploys the app quickly with:
- **Vercel** for frontend/backend (Next.js)
- **Supabase** for auth + database
- **No Piston hosting required** (code execution can be skipped)

---

## 1) Prepare Supabase

Make sure your Supabase project is ready:

- Auth enabled (Email login)
- Tables created (`users`, `problems`, `submissions`, `interviews`, `analytics`)
- RLS policies in place
- Seed at least a few rows in `problems`

---

## 2) Required environment variables

Set these in Vercel project settings:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `GEMINI_API_KEY` (optional)

Optional for code execution:

- `PISTON_URL` or `NEXT_PUBLIC_PISTON_URL`

If you are skipping Piston, leave it unset.

---

## 3) Push code to GitHub

This repository should contain only `ai-mock-interview` project files.

If your local repo already tracks the app:

```bash
git add .
git commit -m "Prepare app for Vercel deployment without required Piston hosting"
git push origin main
```

---

## 4) Deploy on Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Import `keerthanabadavath/ai-mock-interview`
3. Framework preset: Next.js (auto-detected)
4. Add env vars listed above
5. Click **Deploy**

---

## 5) Post-deploy checks

Open your deployed URL and verify:

- Login page works
- Email sign up/sign in works
- Dashboard loads
- Problems page loads from Supabase
- Interview and analytics pages render

If Piston is not configured:
- Run/Submit in coding page should show a friendly unavailable message

---

## 6) Common issues

### Build succeeds, login fails
- Check Supabase URL/key values in Vercel env
- Ensure key is anon key (not service role)

### Dashboard empty
- Usually missing data in Supabase tables
- Insert sample problems and user-related rows as needed

### Runtime env changes not reflected
- Redeploy after changing Vercel environment variables

---

## 7) Minimum viable demo script

For fast presentation:

1. Show landing page
2. Register/sign in with email
3. Show dashboard
4. Show problems list and open a problem
5. Show interview flow
6. Show analytics/leaderboard page

Mention:
- code execution is modular and can be enabled later by configuring Piston URL

