# Day 17 Tutorial & Exercise: Mini-CTF, 4 UI States & `security-audit` Skill

Work with your **Pilot & Co-Pilot** partner. Today has two hands-on parts:
1. **Part 1 (15 min):** Ethical-hacker **Mini-CTF** on `sample-materials/insecure-demo-app/`.
2. **Part 2 (35 min):** Add **5 plain-English Acceptance Criteria** and run the **`security-audit` Skill** on your own **Day 15/16 app**.

> **Safety Note:** All keys in `insecure-demo-app/` are obviously fake placeholders (`DEMO_FAKE_...`) so you can safely practice without triggering GitHub secret-scanning alerts.

---

## Part 1: Mini-CTF on `insecure-demo-app/` (15 Minutes)

Make a quick working copy of `sample-materials/insecure-demo-app/` so you can keep the original clean, then open `index.html` in Google Chrome (directly or via `python3 -m http.server 8000`).

### Flag #1: Hardcoded Secret in Frontend JS (4 min)
1. In Chrome, right-click the page → **View Page Source** (or press `Cmd+Option+J` / `Ctrl+Shift+J` → **Sources**).
2. Press `Cmd/Ctrl + F` and search for `SECRET` or `KEY`.
3. Write down the exact variable name and fake key exposed to every visitor:
   - *Finding:* `_______________________________________`

### Flag #2: The Plastic Admin Badge (5 min)
1. Look at **Admin Payouts & Private Client Roster** — it says *"Restricted area: Admin privileges required."*
2. Open Chrome DevTools → **Console** tab and run:
   ```js
   localStorage.setItem("isAdmin", "true");
   location.reload();
   ```
3. **Flag captured!** Did the restricted Admin Panel unlock without logging in?

### Flag #3: Executable Note / XSS (6 min)
1. In **Team & Client Notes**, post a normal note like `"Called client"`.
2. Now paste this harmless test payload and click **Post Note**:
   ```html
   <img src=x onerror="alert('XSS Flag Captured!')">
   ```
3. **Flag captured!** Did a popup alert execute inside your browser?
4. **Patch & Re-Test:** Ask Antigravity to fix all 3 flaws in your working copy (remove hardcoded secret, remove `localStorage` `isAdmin` gate, switch `.innerHTML` → `.textContent`). Refresh Chrome and **repeat each attack**:
   - View Source contains no secret key.
   - `localStorage.setItem("isAdmin", "true")` unlocks nothing.
   - `<img src=x onerror="...">` prints safely as plain literal text with **no popup**!

---

## Part 2: Harden Your Own Day 15/16 App (35 Minutes)

Switch to your **personal/work Day 15/16 app** (Lifeboat: use a fresh unpatched copy of `sample-materials/insecure-demo-app/`).

### Milestone 1: 4 UI States & 5 Acceptance Criteria (12 min)
1. Copy `sample-materials/acceptance-criteria-template.md` into your project root and rename it `ACCEPTANCE_CRITERIA.md`.
2. Fill in **5 short plain-English Given/When/Then checks** covering:
   - **Check 1:** Core flow or calculation (Happy Path).
   - **Check 2:** Weird/edge input (empty spaces, `0`, negative numbers, or long text).
   - **Check 3:** **Empty State** (what shows when there are 0 saved items).
   - **Check 4:** **Error State** (clear plain-English message without losing typed text).
   - **Check 5:** **Loading & Success State** (disabled `"Saving..."` button + confirmation).
3. Run **Prompt A** from `student-notes.md` in Antigravity to fill any missing UI states.
4. Click through all **5 checks manually in Chrome** and check them off inside `ACCEPTANCE_CRITERIA.md`!

### Milestone 2: Install & Run the `security-audit` Skill (13 min)
1. Copy `sample-materials/security-audit/` into `.agents/skills/security-audit/` at your project root:
   ```text
   your-project/
   └── .agents/
       └── skills/
           └── security-audit/
               ├── SKILL.md
               └── references/
                   └── vibe-coder-owasp-checklist.md
   ```
2. Open `SKILL.md` and confirm lines 1–8 start with `---`, have `name: security-audit` and `description:`, and close with `---`.
3. Run **Prompt B** from `student-notes.md` to get a plain-English **CRITICAL / HIGH / MEDIUM / LOW** report.
4. **Supabase users:** Open **Supabase Dashboard → Authentication → Policies**, copy your table rules, and paste them into Antigravity using **Prompt D**.

### Milestone 3: Fix, Re-Audit, Re-Check & Commit (10 min)
1. Use **Prompt C** from `student-notes.md` to patch all **CRITICAL** and **HIGH** findings (plus quick `http://` or `.gitignore` fixes).
2. Re-run `security-audit` and verify **0 CRITICAL and 0 HIGH findings remain**.
3. Re-test your **5 Acceptance Criteria checks** in Chrome to prove security fixes didn't break any features!
4. Commit cleanly to Git:
   ```bash
   git add .
   git commit -m "Day 17: acceptance criteria, 4 UI states, and security-audit fixes"
   git push
   ```

---

## Stretch Goal (Finished Early?)
Check `.agents/hooks.json` and `secret-guard.sh` from Day 12 — verify the hook blocks saving a fake secret pattern automatically. Then save a 1-page `SECURITY_AUDIT.md` summary (date, findings fixed, and reminder to set API billing caps).

---

## Done Checklist (Before You Leave Today)
- [ ] Captured all 3 Mini-CTF flags in `insecure-demo-app/` and proved each fix blocks the attack.
- [ ] `ACCEPTANCE_CRITERIA.md` saved with 5 plain-English checks; all 4 UI states verified in Chrome.
- [ ] `.agents/skills/security-audit/` installed and run on your own app — **0 CRITICAL / 0 HIGH** remaining.
- [ ] `.gitignore` excludes `.env` and `.env.local`; Git commit pushed.

---

## REQUIRED Take-Home Prep for Day 18 (5–10 Minutes)

Next class is **Day 18: Custom Domains, Payments & Launch**! Complete these **2 free sign-ups** at home so we don't lose 30 minutes of class to email verifications:

1. **Free Cloudflare Account (OR Vercel Account):**
   - **Cloudflare:** [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) (free plan — no credit card needed for Cloudflare Pages).
   - **OR Vercel:** [vercel.com/signup](https://vercel.com/signup) (free Hobby tier — sign in with your existing GitHub account).
2. **Free Stripe Account (Test Mode ONLY):**
   - Go to [dashboard.stripe.com/register](https://dashboard.stripe.com/register) and verify your email.
   - Toggle **"Test mode"** ON in the top-right switch.
   - *Important:* **Do NOT fill out bank account, tax ID, or business activation forms** — Stripe Test Mode works immediately for practice Payment Links and test checkouts!
