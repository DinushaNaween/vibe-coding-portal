# Day 14 Student Notes: Adding Memory — Databases with Supabase

> **Today's Big Idea:** `localStorage` only remembers things inside one browser on one device. A **cloud database** gives your app real memory across refreshes, browsers, and phones.

---

## 1. Plain-English Concepts

### The Restaurant Analogy
| Layer | Restaurant Role | In Our App |
| :--- | :--- | :--- |
| **Frontend** | Dining room & menu | `index.html` (HTML, CSS, JavaScript running in Chrome) |
| **Database** | Kitchen pantry & ledger | **Supabase** (Postgres database in the cloud) |
| **API Client** | Waiter carrying orders | `@supabase/supabase-js` loaded via CDN |

### Tables, Rows, and Columns (Just Like Excel)
- **Table:** One spreadsheet tab (for example, `tracker_entries`).
- **Columns:** The headers across the top (`title`, `amount`, `category`, `status`, `entry_date`). Each column has a strict **data type** (`text`, `numeric`, `date`, `uuid`) so bad data can't sneak in.
- **Rows:** Each individual expense or client lead you save.

### CRUD: The 4 Actions Every App Needs
| Letter | Action | What It Does | Supabase JS Example |
| :--- | :--- | :--- | :--- |
| **C** | **Create** | Save a new row | `.insert([payload])` |
| **R** | **Read** | Fetch saved rows | `.select('*')` |
| **U** | **Update** | Change status or edit fields | `.update({ status: 'Done' }).eq('id', id)` |
| **D** | **Delete** | Remove a row | `.delete().eq('id', id)` |

---

## 2. The #1 Safety Rule for Supabase Keys

In **Supabase &rarr; Project Settings &rarr; API**, you will see two keys:

1. **`anon` / `publishable` key** — **SAFE for frontend code.** Think of it as the public reception desk number.
2. **`service_role` / `secret` key** — **NEVER PUT THIS IN FRONTEND CODE.** Think of it as the master key to the entire building that bypasses all security locks.

> **Always preview via `localhost`:** Starting today, run `python3 -m http.server 8000` and open `http://localhost:8000` in Chrome. Do **not** double-click `index.html` (`file://...`), because modern ES module imports and Service Workers need a real `http://` or `https://` origin.

---

## 3. Copy-Paste Prompts for Google Antigravity

### Prompt 1: Customize the Starter Tracker (Expenses or Leads)
```text
Read index.html in this folder. Keep all existing Supabase connection code, input validation, and XSS-safe textContent rendering intact.

Customize this app for my [Expense Tracker / Client Lead Tracker]:
1. Update the page title, subtitle, and form labels to match my track.
2. Replace the Category/Source text box with a clean dropdown of 5 realistic options for my workflow.
3. Add a search bar above the list that filters visible rows by title or notes without breaking the existing type filter buttons.
4. Keep mobile layout clean at 375px wide with at least 44px button heights.

After editing, tell me exactly what changed and how to test it on http://localhost:8000.
```

### Prompt 2: Add Inline Confirmation Before Delete
```text
In index.html, improve the Delete button so clicking it once asks "Confirm Delete?" (with a Cancel option) instead of deleting immediately, without using ugly browser alert/confirm popups. Keep using textContent for all user data.
```

### Prompt 3: Debug a Supabase Error from DevTools
```text
I opened Chrome DevTools Console and got this exact red error:
[PASTE RED ERROR HERE]

Inspect index.html and explain in 2 plain-English sentences what caused it, then fix only what is broken.
```

---

## 4. Common Errors & Quick Fixes

| Error / Symptom | What It Means | Quick Fix |
| :--- | :--- | :--- |
| **Setup Warning Banner stays visible** | Placeholder URL or key was not replaced | Paste your real Project URL (`https://...supabase.co`) and `anon` key in `index.html`, then save (`Cmd/Ctrl + S`). |
| **`Could not find the table 'public....'`** | Table hasn't been created yet, or table name typo | Run `schema.sql` in Supabase **SQL Editor** and check `TABLE_NAME` matches. |
| **`new row violates row-level security policy`** | RLS is turned on, but no policy allows `anon` yet | Re-run the Day 14 policy section of `schema.sql` in SQL Editor. |
| **`Failed to fetch` / CORS / Module error** | Opened `index.html` via `file://` | Run `python3 -m http.server 8000` in your project folder and open `http://localhost:8000`. |
| **Changes don't show up after saving** | Browser cached old version | Press `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows). |
