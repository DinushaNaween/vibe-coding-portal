# Day 14 Tutorial & Exercise: Build a Cloud-Backed Tracker

**Goal:** Connect a clean HTML/CSS/JS frontend to a real **Supabase Postgres** database so your entries persist across page refreshes, incognito windows, and other devices.

---

## Part 1: Guided Follow-Along (15 Minutes)

Follow these steps together with your instructor to get your first cloud database working.

### Step 1: Copy the Starter Files
1. Create a new folder for today's project (or copy `sample-materials/tracker-starter/` into your working repo as `day-14-tracker/`).
2. Open that folder in **Google Antigravity**.

### Step 2: Create Your Database Table in Supabase
1. Log into [supabase.com](https://supabase.com) and open your starter project.
2. In the left sidebar, click **SQL Editor** &rarr; **New query**.
3. Open `sample-materials/schema.sql`, copy the entire SQL script, paste it into the SQL Editor, and click **Run**.
4. Click **Table Editor** in the left sidebar and select **`tracker_entries`**. You should see **3 starter rows** already waiting inside your table!

> **Note:** Look at the comment in `schema.sql` about the *Temporary Day 14 Demo Policy*. Right now anyone with your public key can read/write this demo table so we can focus on CRUD first. Next week (Day 15), we will lock it down with User Login + Row-Level Security!

### Step 3: Connect Your Frontend to Supabase
1. In Supabase, go to **Project Settings** (gear icon at bottom left) &rarr; **API**.
2. Copy two values:
   - **Project URL** (looks like `https://abcdefghijkl.supabase.co`)
   - **`anon` `public` key** (a long string—make sure it says `anon` / `publishable`, **NOT** `service_role`!)
3. Open `index.html` in Antigravity and paste both values into lines ~278–279:
   ```js
   const SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
   const SUPABASE_ANON_KEY = 'YOUR_PUBLIC_ANON_KEY';
   ```
4. Save the file (`Cmd + S` or `Ctrl + S`).

### Step 4: Test Live Persistence
1. In Antigravity's terminal, run:
   ```bash
   python3 -m http.server 8000
   ```
2. Open Chrome and visit `http://localhost:8000`.
3. Verify the 3 sample rows appear!
4. Add a new entry using the form, click **Save to Cloud**, and wait for the green **"Saved to Supabase!"** banner.
5. Refresh the page (`Cmd + R` / `Ctrl + R`) — your new entry stays!
6. Open an **Incognito Window** to `http://localhost:8000` — your entry is still there!

---

## Part 2: Independent / Paired Exercise (35 Minutes)

Pick **one** real-world track that fits your job or side project:
- **Track A: Expense Tracker** (freelance receipts, team lunches, software subscriptions)
- **Track B: Client Lead Tracker** (prospective clients, estimated deal value, follow-up status)

### Your Mission
Use Google Antigravity to upgrade your starter app with **4 improvements**:

1. **Tailor the Form & Labels:**
   - Replace generic "Expense / Client Lead" wording with your chosen track's language (e.g., for Leads: *Client Name*, *Deal Value ($)*, *Lead Source*, *Next Step Notes*, and status options like *New*, *Contacted*, *Won*).
   - *(Tip: If you add custom status names, make sure they still fit in the `text` column or check `schema.sql` constraints—`status` accepts any text!)*
2. **Add a Search Box & Summary Polish:**
   - Add a search input above the list so you can filter entries by keyword in real time.
   - Make sure the **Visible Entries** and **Total Amount** cards update automatically when searching or filtering.
3. **Add Safe Inline Edit or Two-Step Delete:**
   - Either allow editing an entry's amount/notes inline, **or** upgrade the Delete button to require a second click ("Confirm Delete?") so nobody deletes data by accident.
4. **Test All 4 UI States & Mobile Layout:**
   - Open Chrome DevTools (`Cmd + Option + J` / `Ctrl + Shift + J`), toggle the **Device Toolbar** (`375px` width), and verify:
     - Zero horizontal scrolling.
     - **Loading** message appears briefly while fetching.
     - **Empty** message appears cleanly when a search matches nothing.
     - **Error** banner works if you submit an empty title or negative amount.
     - **Success** banner confirms saves, updates, and deletes.

### Stretch Goal (If You Finish Early)
- Add a **"Export CSV"** button that downloads currently visible rows as a `.csv` spreadsheet file!
- Push your Day 14 folder to GitHub and enable **GitHub Pages** so you can open your tracker from your phone.

---

## Done Checklist (Before Share-Out)
- [ ] New entries added in the browser appear inside **Supabase &rarr; Table Editor**.
- [ ] **Mark Done / Reopen** updates the row in Supabase and survives a refresh.
- [ ] **Delete** removes the row from Supabase and survives a refresh.
- [ ] Chrome DevTools Console shows **zero red errors**.
- [ ] Only the public **`anon`** key is in `index.html` (never `service_role`).
- [ ] Work is committed to Git (`git commit -m "Day 14: Cloud tracker with Supabase"`).

---

## Take-Home Prep for Day 15 (2 Minutes)
Next week, we turn your single-user tracker into a **multi-user app with Sign-Up, Login, and private Row-Level Security** so two people using the same URL can never see each other's data.
- **Prep:** Keep your Day 14 Supabase project active and make sure your working Day 14 code is committed cleanly in Git.
