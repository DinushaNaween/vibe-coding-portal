# Day 15 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 15: User Accounts & Login (Supabase Auth + RLS)** — Phase 3, Week 2!  
This folder contains everything you need to upgrade your Day 14 shared cloud tracker into a **real multi-user app** where every person signs up, logs in, and only ever sees their own private entries.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive Hotel Keycard & RLS Policy Simulator** and a **5-Tab Auth & RLS Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text viewer for the Hotel Keycard table, Confirm email tip, and copy-paste prompts. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow from top to bottom to lock your table, add Sign Up / Log In / Log Out with Antigravity, and run the two-account Incognito privacy proof. |
| **`auth-rls-policies.sql`** | **Ready-to-Run Supabase RLS Upgrade Script** | Open in Supabase **SQL Editor → New query**, paste the entire script, and click **Run** to add `user_id`, drop Day 14's open policy, and enable all 4 CRUD locks. |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Play with the **Interactive Hotel Keycard & RLS Policy Simulator** in Section 3: switch between `Logged Out`, `Alice (uid-101)`, and `Bob (uid-202)`, toggle `RLS Enabled` and `Old Day 14 USING(true) Dropped`, and test `SELECT / INSERT / UPDATE / DELETE`!

2. **Save a Git Checkpoint & Configure Email Auth:**
   - Inside your Day 14 tracker folder, run: `git add . && git commit -m "Checkpoint before Day 15 Auth and RLS"`.
   - In Supabase → **Authentication → Providers → Email**, toggle **Confirm email OFF** during class/home testing with dummy emails (like `alice@test.com`). **Remember:** turn **Confirm email back ON** before launching to real public users!

3. **Lock Your Database & Add Login UI (`tutorial-and-exercise.md`):**
   - Paste and **Run** `auth-rls-policies.sql` in **Supabase → SQL Editor** — confirm your old Day 14 rows disappear when logged out (that proves RLS is locked!).
   - Paste **Prompt 1** from `student-notes.md` into **Google Antigravity** to add Sign Up, Log In, Log Out, and `onAuthStateChange`.
   - Keep your **Publishable key (`sb_publishable_...`)** or legacy **`anon` key (`eyJ...`)** in frontend code — **never** paste a Secret (`sb_secret_...`) or `service_role` key into HTML or GitHub!

4. **Run the Two-Account Privacy Proof & Prep for Day 16:**
   - Sign up as `alice@test.com` in **Normal Chrome** (add 2 rows) and `bob@test.com` in an **Incognito Window** (verify Bob sees 0 rows, add 1 row).
   - Confirm two distinct `user_id` UUIDs in **Supabase → Table Editor → `tracker_entries`**, commit cleanly to Git, and push to GitHub.

---

## Quick Troubleshooting & Day 16 Prep

- **`Email not confirmed`?** Toggle **Confirm email OFF** in **Authentication → Providers → Email** (delete & recreate any earlier unconfirmed test user). Turn it back **ON** before public launch!
- **All Day 14 rows disappeared?** Good news — nothing was deleted! Old rows have `user_id = NULL`, so RLS hides them safely.
- **Bob still sees Alice's rows?** Run `DROP POLICY IF EXISTS "Day 14 temporary public demo access" ON public.tracker_entries;` in SQL Editor.
- **Day 16 Prep (Installable Phone Apps / PWAs):** Push your working Day 15 app to **GitHub**, enable **GitHub Pages** (**Settings → Pages → Deploy from `main`**), verify your live URL loads on your laptop, and bring your **charged smartphone** to next week's class!
