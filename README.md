# SEND // Training Protocol

Personal climbing + strength training app. React + Vite frontend, Supabase backend, magic-link auth, cross-device sync.

## What you're getting

- 5 tabs: Today (with checkbox-able exercise list per day), Week, Nutrition, Progress (bodyweight + lift PRs + sends), Program (principles + progression rules)
- Magic link sign-in (no passwords)
- Data syncs across phone, laptop, anywhere you sign in
- Installable as a PWA on iOS/Android home screen

---

## Setup walkthrough

You need Node.js 18+ installed. Check with `node -v`.

### 1. Create a Supabase project

1. Go to **[supabase.com](https://supabase.com)** and sign up (free tier is plenty for this).
2. Click **New Project**. Name it whatever — `send-training` works. Pick a region close to you (London → `eu-west-1` or `eu-west-2`). Set a strong database password (you won't need it often, but save it somewhere). Click Create.
3. Wait ~2 minutes for the project to provision.

### 2. Run the database schema

1. In your Supabase dashboard, click **SQL Editor** in the left sidebar.
2. Click **New query**.
3. Open the file `supabase/schema.sql` from this project and paste the entire contents into the editor.
4. Click **Run** (or Cmd/Ctrl+Enter). You should see "Success. No rows returned." That's correct — it created tables and policies.
5. To verify, click **Table Editor** in the sidebar. You should see four tables: `sessions`, `weights`, `sends`, `lift_prs`.

### 3. Configure auth

1. In the dashboard, go to **Authentication → Providers**.
2. **Email** should already be enabled. Click into it.
3. Make sure **Enable Email provider** is on.
4. Under **Confirm email** — toggle this OFF for magic links to work without an extra verification step. (Magic links inherently confirm email by clicking them.)
5. Click Save.

(Optional but recommended) Go to **Authentication → URL Configuration** and add your dev URL (`http://localhost:5173`) and your eventual production URL to **Redirect URLs**.

### 4. Get your API credentials

1. In the dashboard, go to **Project Settings → API** (gear icon, bottom of sidebar).
2. Copy the **Project URL** (looks like `https://xxxxx.supabase.co`).
3. Copy the **anon / public** key (long string starting with `eyJ...`). This is safe to expose in browser code — RLS policies are what actually protect data.

### 5. Set up the local project

```bash
# In the project directory
cp .env.example .env
```

Open `.env` and paste your values:

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

Then install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Enter your email → check inbox → click the magic link → you're in.

### 6. Restrict signups to just you (optional but recommended)

Since this is a private app, you don't want anyone with the URL to sign up. After you've logged in once and confirmed your account exists:

1. Go to **Authentication → Providers → Email** in Supabase.
2. Toggle off **Enable email signups**.

Now only existing users (you) can sign in. New emails will get rejected.

---

## Deployment (so you can use it on your phone from anywhere)

### Easiest: Vercel

1. Push this project to a GitHub repo.
2. Go to **[vercel.com](https://vercel.com)**, sign in with GitHub.
3. Click **Add New → Project**, import your repo.
4. Vercel auto-detects Vite. In **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click Deploy. ~30 seconds later you have a `https://your-app.vercel.app` URL.
6. Back in Supabase **Authentication → URL Configuration**, add your Vercel URL to **Redirect URLs** so magic links work in production.

### Add to phone home screen

1. Open the deployed URL in Safari (iPhone) or Chrome (Android).
2. iPhone: tap Share → **Add to Home Screen**.
3. Android: tap menu → **Install app** or **Add to Home screen**.

You now have an icon that opens full-screen, no browser chrome. Sign in once with the magic link and you stay signed in.

---

## Project structure

```
src/
  components/
    AuthScreen.jsx     — magic link sign-in
    TodayPanel.jsx     — week grid + active session view
    Panels.jsx         — Week, Nutrition, Progress, Program tabs
  hooks/
    useAuth.js         — Supabase auth wrapper
    useTrainingData.js — all reads/writes for sessions, weights, sends, PRs
  data/
    program.js         — the entire training program. EDIT THIS to change exercises.
  lib/
    supabase.js        — Supabase client singleton
  App.jsx              — auth gate + tab routing
  main.jsx             — React entry
  styles.css           — all styles
supabase/
  schema.sql           — DB tables + RLS policies (run once)
```

To customize the program, edit `src/data/program.js`. Everything else is wiring.

---

## Troubleshooting

**Magic link goes to localhost when I'm in production**
You forgot step 5 in Deployment — add your prod URL to Redirect URLs in Supabase.

**"Failed to fetch" on sign-in**
Check `.env` is set correctly and you've restarted `npm run dev` after editing it. Vite only reads env vars at startup.

**Data not saving**
Open browser console. If you see RLS errors, the schema didn't run cleanly — re-run `supabase/schema.sql`.

**Want to wipe everything and start over**
Use the "Reset All Data" button at the bottom of the Progress tab. Or in Supabase Table Editor, delete all rows from each table.
