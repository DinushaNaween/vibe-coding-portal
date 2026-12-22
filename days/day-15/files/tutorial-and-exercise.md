# Day 15 Tutorial & Exercise: Private Accounts with Supabase Auth & RLS

**Goal:** Upgrade your Day 14 tracker so every person creates their own account, logs in, and **only sees their own private entries**—enforced directly inside Supabase Postgres.

---

## Part 1: Guided Follow-Along (15 Minutes)

### Step 1: Save a Git Checkpoint First
Before modifying your working Day 14 app, save a clean restore point:
```bash
git add .
git commit -m "Checkpoint before Day 15 Auth and RLS"
```
*(Missed Day 14 or broke your folder? Copy `days/day-14-databases-supabase/sample-materials/tracker-starter/index.html` into a fresh folder and paste your Supabase URL + `anon` key as your Lifeboat!)*

### Step 2: Configure Email Auth for Fast Classroom Testing
1. Open your project on [supabase.com](https://supabase.com).
2. In the left sidebar, click **Authentication** &rarr; **Providers** &rarr; **Email**.
3. Temporarily toggle **Confirm email** to **OFF** and click **Save**.
   - *(We do this so you can test dummy accounts like `alice@test.com` without waiting for inbox links. Before real public launch, turn this back ON!)*

### Step 3: Lock Your Database Table with RLS
1. In Supabase, click **SQL Editor** &rarr; **New query**.
2. Open `sample-materials/auth-rls-policies.sql`, copy the entire SQL script, paste it in, and click **Run**.
3. Open `http://localhost:8000` (run `python3 -m http.server 8000` if your local server isn't running) and refresh the page.
4. **Watch what happens:** Your old Day 14 rows disappear!
   - Why? Because we deleted the open public policy and locked the table. Since nobody is logged in yet, Supabase refuses to hand over any rows. That is **Row-Level Security in action!**

---

## Part 2: Independent / Paired Exercise (35 Minutes)

### Step 1: Add the Login & Sign-Up Screen Using Antigravity
1. Open your tracker folder in **Google Antigravity**.
2. Copy **Prompt 1** from `student-notes.md` and run it in Antigravity.
3. Review the changes Antigravity proposes (make sure it keeps `SUPABASE_ANON_KEY`, uses `textContent` for user data, and keeps your existing tracker features).

### Step 2: Test User A (Normal Chrome Tab)
1. Reload `http://localhost:8000` (hard refresh with `Cmd + Shift + R` or `Ctrl + Shift + R`).
2. You should now see the **Log In / Create Account** card instead of the tracker form.
3. Enter `alice@test.com` and password `password123`, then click **Create Account**.
4. Once logged in, verify:
   - Your email appears in the top bar with a **Log Out** button.
   - Add 2 entries (for example, *"Alice Coffee — $6.50"* and *"Alice Laptop Stand — $45.00"*).
   - Refresh the page (`Cmd + R` / `Ctrl + R`): you stay logged in, and both entries remain!
5. Open **Supabase &rarr; Table Editor &rarr; `tracker_entries`** and scroll right to the **`user_id`** column—notice both rows are automatically stamped with Alice's UUID!

### Step 3: Test User B (Incognito Window — Proof of Privacy!)
1. Open a **Chrome Incognito Window** (`Cmd + Shift + N` / `Ctrl + Shift + N`) and visit `http://localhost:8000`.
2. Notice you are logged out (different session!).
3. Create a second account: `bob@test.com` with password `password123`.
4. Verify:
   - Bob sees **0 entries** (Empty State)—he **cannot** see Alice's rows!
   - Add 1 entry as Bob (*"Bob Train Ticket — $18.00"*).
   - Switch back to Alice's normal Chrome window and refresh: Alice still **only** sees her 2 entries!

### Step 4: Polish & Edge Cases
Ask Antigravity to add one or both UX touches:
- A **"Show / Hide Password"** toggle button (`>= 44px` tall) on the login form.
- Friendly confirmation when clicking **Create Account** (e.g., disabling the button while signing up so users don't double-click).
- Verify mobile view (`375px` in Chrome DevTools) has zero horizontal scroll on both the Login screen and the Logged-In screen.

### Stretch Goal (If You Finish Early)
- Open Chrome DevTools **Network** or **Console** tab while logged out and verify that even if someone manually runs a `select('*')` query in Console, Supabase returns `[]` (empty array)—never another user's data!
- Push your updated Day 15 code to GitHub (`git push`) so it's live on GitHub Pages.

---

## Done Checklist (Before Share-Out)
- [ ] `auth-rls-policies.sql` ran cleanly in Supabase SQL Editor.
- [ ] Old public Day 14 policy is gone; `SELECT`, `INSERT`, `UPDATE`, `DELETE` policies are visible in **Supabase &rarr; Authentication &rarr; Policies**.
- [ ] Sign Up, Log In, and Log Out all work without red Console errors.
- [ ] Logging out immediately clears visible rows from the screen.
- [ ] Two-account Incognito test proved User A and User B cannot see each other's rows.
- [ ] Changes committed to Git (`git commit -m "Day 15: Added Supabase Auth and RLS"`).

---

## Take-Home Prep for Day 16 (5 Minutes)
Next week we turn your app into a **real installable mobile app (PWA)** on your own iPhone or Android home screen!
- **Required Pre-Work:**
  1. Push your working Day 15 project to **GitHub** and make sure **GitHub Pages** is enabled (Repo **Settings &rarr; Pages &rarr; Deploy from `main` branch**).
  2. Test opening your `https://<your-username>.github.io/<repo-name>/` URL on your laptop so you know it loads cleanly.
  3. Bring your **charged smartphone** to next week's class!
