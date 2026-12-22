# Day 17 Student Notes: Bug-Free & Secure Vibe Apps

Welcome to **Day 17** of our **21-day course**! Today you turn a working prototype into an app coworkers, customers, and paying clients can actually trust—**before we launch live on Day 18**.

---

## 1. The "Happy Path" Trap & The 4 UI States

When you ask Google Antigravity to build an app, it naturally optimizes for the **Happy Path**—fast Wi-Fi, valid inputs, and one polite click. Real users leave boxes blank, click **Save** twice, and lose signal.

Before calling any screen "done," check all **4 UI States**:

| State | What the User Sees | Why It Matters |
| :--- | :--- | :--- |
| **1. Loading** | Spinner or disabled `"Saving..."` button | Stops double-clicks from creating duplicate records |
| **2. Empty** | Friendly message + button (*"No items yet — add your first one!"*) | Prevents users from thinking a blank page crashed |
| **3. Error** | Clear red banner in plain English (keeping typed text intact) | Replaces silent failures or cryptic developer errors |
| **4. Success** | Updated screen + quick confirmation (*"Saved!"*) | Gives users confidence their action worked |

---

## 2. Plain-English Acceptance Criteria (`Given / When / Then`)

Think of **Acceptance Criteria** as a pilot's pre-flight checklist. You write **5 short rules** anyone can test manually in Chrome in 10 seconds:

- **Given** a blank description box, **When** the user clicks **Save**, **Then** show a clear error message and do **not** add an empty row.
- **Given** a \$100.00 subtotal and 10% tax, **When** the user clicks **Calculate**, **Then** display `\$110.00` (not `10010`).

> **Why write these down?** After every Antigravity edit—or security fix—you re-check your 5 rules in Chrome in under a minute so nothing quietly breaks.

---

## 3. Golden Rule of Security: The Browser Belongs to the Visitor

Every `.html`, `.css`, and `.js` file you deploy is downloaded onto your visitor's laptop. Anyone can press `F12` (DevTools) to **read every line** and **edit** any variable, price, or `localStorage` value.

### The Big 3 Vibe-Coder Security Disasters

1. **Hardcoded Secrets in Frontend JS ("Vault Key Taped to the Shop Window")**
   - **Never in frontend JS:** Stripe secret keys (`sk_live_...`), Supabase `service_role` keys, OpenAI/Gemini API keys, DB passwords. Put them on a backend server or in `.env` (listed in `.gitignore`).
   - **Safe in frontend JS:** Supabase **Project URL** and **`anon` / `publishable` key** — *only* when Row-Level Security (RLS) is turned **ON**.
2. **Missing Supabase Row-Level Security ("Apartment Building Without Door Locks")**
   - Login (**Authentication**) checks your ID at the lobby. **RLS (Authorization)** locks *each apartment door*.
   - Never turn RLS off or leave a lazy `USING (true)` policy on private tables. Enforce `auth.uid() = user_id`:
     ```sql
     ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

     CREATE POLICY "Users read own notes"
     ON notes FOR SELECT
     USING (auth.uid() = user_id);
     ```
     Repeat for `INSERT` (`WITH CHECK (auth.uid() = user_id)`), `UPDATE`, and `DELETE`.
3. **Trusting the Browser ("Plastic Sheriff Badge" + Unsafe `innerHTML`)**
   - **Fake Admin Gates:** Anyone can open Console and run `localStorage.setItem("isAdmin", "true")`. Real admin access must be verified by the **server/database**.
   - **XSS via `innerHTML`:** Rendering user text with `element.innerHTML` lets attackers inject `<img src=x onerror="...">` code. Always use **`.textContent`** instead (a glass display case—readable, never executable!).

---

## 4. Three More Everyday Protections

- **SQL Injection ("The Literal Waiter"):** Never glue user input directly into raw SQL strings (`"... WHERE name = '" + input + "'"`). Supabase SDK methods like `.eq('user_id', user.id)` keep user values safely separated (**parameterized query**).
- **Bots & Surprise Bills ("The Prepaid Debit Card"):** Set a **\$5–\$20 monthly spending cap / budget alert** on cloud and AI API accounts, and add spam protection (Web3Forms/Formspree or Cloudflare Turnstile) to public forms.
- **Always Use `https://`:** GitHub Pages, Cloudflare Pages, and Vercel include free `https://` encryption automatically.

---

## 5. Three-Layer Antigravity Defense

1. **Rules (`GEMINI.md`, Day 10)** — Always-on habits (*"Use `textContent`, support 4 UI states"*).
2. **Hooks (`secret-guard.sh`, Day 12)** — Auto-blocks real `sk_live_` or `service_role` keys before save.
3. **Skill (`.agents/skills/security-audit/`, Today!)** — On-demand **Vibe-Coder OWASP Checklist** audit before every deploy!

```text
your-project/
└── .agents/
    └── skills/
        └── security-audit/
            ├── SKILL.md
            └── references/
                └── vibe-coder-owasp-checklist.md
```

---

## 6. Copy-Paste Antigravity Prompts

### Prompt A: Upgrade the 4 UI States
```text
Review index.html and app.js for the 4 UI states: Loading, Empty, Error, and Success.
1. Add a Loading state (disable submit buttons and show "Saving..." during async actions).
2. Add a friendly Empty state when there are 0 items.
3. Add a visible, plain-English Error banner if validation fails or a request errors (keeping typed text intact).
4. Show a clear Success confirmation when an item is saved.
Keep my existing theme and summarize every change in plain English.
```

### Prompt B: Run the `security-audit` Skill
```text
Use the security-audit skill to inspect this entire project against references/vibe-coder-owasp-checklist.md.
Present a plain-English report grouped by CRITICAL, HIGH, MEDIUM, and LOW with exact file names and line numbers. Do not edit files yet—wait for my confirmation.
```

### Prompt C: Fix Findings & Re-Audit
```text
Fix all CRITICAL and HIGH findings from your security audit report using minimal, clean changes (no secrets in frontend JS, no localStorage admin trust, and .textContent instead of .innerHTML).
After fixing:
1. Summarize each change in plain English.
2. Re-run the security-audit skill to confirm 0 CRITICAL and 0 HIGH findings remain.
```

### Prompt D: Audit Supabase RLS Policies (Dashboard Copy)
```text
Here are my Supabase table columns and current RLS policies from the Dashboard:
[PASTE YOUR TABLE SCHEMA OR POLICY SUMMARY HERE]

Check these against the Vibe-Coder OWASP Checklist. Flag any missing RLS, missing auth.uid() checks, or USING (true) policies, and give me the exact SQL to fix them.
```
