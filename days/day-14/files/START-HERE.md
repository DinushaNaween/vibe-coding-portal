# Day 14 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 14: Adding Memory — Databases with Supabase** (Phase 3, Week 1)!  
This folder contains everything you need to connect a clean HTML/CSS/JS frontend to a real **Supabase Postgres** cloud database so your entries persist across refreshes, Incognito windows, and phones.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive Cloud Table & CRUD Playground**, a **Key Safety Check**, and a **5-Tab Supabase Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text viewer for a quick recap of CRUD, key safety, common errors, and copy-paste prompts. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow from top to bottom to connect your Supabase table, test live persistence, customize Track A (**Expense Tracker**) or Track B (**Client Lead Tracker**), and verify all 4 UI states. |
| **`schema.sql`** | **Ready-to-Run Supabase Database Setup Script** | Copy its entire contents into **Supabase → SQL Editor → New query** and click **Run** to create the `tracker_entries` table, temporary Day 14 demo policy, and 3 starter rows. |
| **`tracker-starter/`** | **Clean Starter Web App (`index.html`)** | **Copy** this entire folder into a fresh **`day-14-tracker/`** folder *before* editing! Keep this copy untouched as a clean backup. |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Play with the **Interactive Cloud Table & CRUD Playground** in Section 4 (it starts with the exact 3 rows from `schema.sql` and narrates every `.insert`, `.select`, `.update`, and `.delete` order!).

2. **Copy the Starter Folder First (Do Not Edit Original!):**
   - Copy **`tracker-starter/`** into a brand-new folder called **`day-14-tracker/`**.
   - Open `day-14-tracker/` in **Google Antigravity**.

3. **Create Your Table & Connect Lines 413–414:**
   - In [supabase.com](https://supabase.com), open **SQL Editor → New query**, paste **`schema.sql`**, and click **Run**. Confirm **Table Editor → `tracker_entries`** shows **3 starter rows**.
   - Go to **Supabase → Settings → API Keys** and copy your **Project URL** plus your public key:
     - You may see the newer **Publishable key (`sb_publishable_...`)** alongside the legacy **`anon` key (`eyJ...`)** — **both are safe for frontend code** as long as RLS protects the table!
     - **NEVER** copy your **Secret key (`sb_secret_...`)** or legacy **`service_role` key** into frontend code or GitHub!
   - Open **`day-14-tracker/index.html`** and look at **lines 413–414**:
     ```js
     const SUPABASE_URL = 'PASTE_YOUR_SUPABASE_URL_HERE';
     const SUPABASE_ANON_KEY = 'PASTE_YOUR_SUPABASE_ANON_KEY_HERE';
     ```
     Replace both placeholders with your real Project URL and public key, then save (`Cmd + S` / `Ctrl + S`).

4. **Preview on `http://localhost:8000` (NOT `file://`) & Customize:**
   - In Antigravity's terminal inside `day-14-tracker/`, run:
     ```bash
     python3 -m http.server 8000
     ```
   - Open **`http://localhost:8000`** in Chrome (**do not double-click `index.html`** — ES module imports need a real `http://` origin!).
   - Verify the 3 rows load, add a 4th row, refresh, and check an **Incognito Window** to prove real cloud memory!
   - Follow **`tutorial-and-exercise.md` Part 2** to customize your Expense or Client Lead Tracker and commit cleanly to Git.

---

## Quick Troubleshooting & Next-Class Prep

- **Yellow Setup Banner stays visible?** Double-check **lines 413–414** of `day-14-tracker/index.html` — make sure both `PASTE_YOUR_...` placeholders were replaced, saved, and hard-refreshed (`Cmd/Ctrl + Shift + R`).
- **`Failed to fetch` / CORS error?** Check Chrome's address bar. If it starts with `file:///`, run `python3 -m http.server 8000` and open **`http://localhost:8000`** instead!
- **`Could not find table` or `violates row-level security policy`?** Re-run `schema.sql` in Supabase **SQL Editor** and verify `TABLE_NAME = 'tracker_entries'` on line 416.
- **Day 15 Prep (Login & Private RLS):** Keep your Day 14 Supabase project active and commit/push your working Day 14 tracker to GitHub. No new account needed—next week we lock down this table with real Sign-Up, Login, and `auth.uid() = user_id`!
