# Day 15 Student Notes: User Accounts & Login (Supabase Auth + RLS)

> **Today's Big Idea:** Adding a login screen in HTML is only half the job. Real privacy happens inside the **database** using **Row-Level Security (RLS)** so User A can never see or delete User B's rows.

---

## 1. Plain-English Concepts

### Never Roll Your Own Auth
Building password login from scratch is one of the easiest ways to leak user data. Instead, we use **Supabase Auth** (Managed Auth), which safely handles password encryption, session tokens, and sign-out for us.

### The Hotel Keycard Analogy
| Security Concept | Hotel Equivalent | In Supabase |
| :--- | :--- | :--- |
| **Authentication (AuthN)** | Checking in at the front desk to get your keycard | `supabase.auth.signUp()` and `signInWithPassword()` |
| **Session Token** | The magnetic stripe on your keycard | Stored safely by Supabase JS so refreshing keeps you logged in |
| **Authorization / RLS (AuthZ)** | Your keycard only unlocks *your* room door | Postgres policies checking `auth.uid() = user_id` |

### Why Frontend Checks Alone Are Unsafe
If you only hide other people's data in JavaScript, anyone who opens Chrome DevTools can still ask Supabase for the full table. **Row-Level Security (RLS)** puts the lock directly on the database rows—even if someone inspects your code, Supabase refuses to return anyone else's data.

### What `auth-rls-policies.sql` Adds
1. **`user_id` column (`DEFAULT auth.uid()`):** Automatically stamps every new row with the logged-in user's unique ID.
2. **Removes Day 14's open policy:** Closes the temporary public demo door.
3. **4 Per-User Policies:** Separate locks for **SELECT** (Read), **INSERT** (Create), **UPDATE** (Edit), and **DELETE** (Remove).

---

## 2. Classroom Testing Tip: Email Confirmation

When testing in class with fake emails like `alice@test.com`:
- Go to **Supabase &rarr; Authentication &rarr; Providers &rarr; Email**.
- Toggle **Confirm email** to **OFF** and click **Save** so you can log in right after signing up during class.
- **Important:** Before launching an app to real customers, turn **Confirm email** back **ON** so bots can't sign up with fake addresses!

---

## 3. Copy-Paste Prompts for Google Antigravity

### Prompt 1: Add Sign-Up / Login / Log-Out to Day 14 Tracker
```text
Read index.html in this folder. Keep my existing Supabase URL, anon key, tracker UI, input validation, and XSS-safe textContent rendering intact.

Add Supabase email/password authentication so this works with my new RLS policies:
1. Add an Auth view (card with Email input, Password input, "Log In" button, and "Create Account" button) that shows when the user is logged out.
2. When logged in, hide the Auth card, show a clean top bar with the user's email and a "Log Out" button, and load the user's tracker entries.
3. Listen to supabase.auth.onAuthStateChange so refreshing the page keeps the user logged in, and logging out clears the visible entries immediately.
4. Validate empty email or password shorter than 6 characters before calling Supabase, and show friendly error or success messages (never raw crashes).
5. Keep mobile layout clean at 375px wide with at least 44px button heights.

After editing, tell me how to test with two separate accounts on http://localhost:8000.
```

### Prompt 2: Add "Forgot Password" or Password Visibility Toggle
```text
In index.html, add a simple "Show / Hide Password" toggle button inside the Auth form so mobile users don't mistype their password. Keep all buttons at least 44px tall.
```

### Prompt 3: Debug an Auth or RLS Error
```text
I tested Sign Up / Login / Saving in Chrome DevTools and got this exact error:
[PASTE RED CONSOLE OR BANNER ERROR HERE]

Explain in 2 plain-English sentences whether this is a frontend bug, a Supabase Auth setting, or a Supabase RLS policy issue, and help me fix it cleanly.
```

---

## 4. Common Errors & Quick Fixes

| Error / Symptom | What It Means | Quick Fix |
| :--- | :--- | :--- |
| **`Email not confirmed`** | Supabase expects you to click a verification email link | For class testing: Supabase &rarr; Authentication &rarr; Providers &rarr; Email &rarr; turn **Confirm email OFF**. |
| **`Password should be at least 6 characters`** | Supabase requires 6+ characters for passwords | Use a 6+ character password (e.g., `test1234`) and add client-side validation. |
| **`new row violates row-level security policy`** | User isn't logged in yet, or `INSERT` policy / `DEFAULT auth.uid()` is missing | Make sure you ran `auth-rls-policies.sql` AND the user is logged in before saving. |
| **All my Day 14 rows disappeared!** | Old Day 14 rows have `user_id = NULL`, so RLS hides them | That means RLS is working! Sign up as a new user and add fresh rows—they will stamp with your `user_id`. |
| **User B sees User A's rows** | Day 14's temporary open policy was not dropped | Run `DROP POLICY IF EXISTS "Day 14 temporary public demo access" ON public.tracker_entries;` in SQL Editor. |
