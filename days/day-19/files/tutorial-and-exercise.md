# Day 19 Tutorial & Exercise: Capstone Kickoff & Sprint 1

Today you will lock a sharp 1-page **`CAPSTONE_SPEC.md`**, wire your **`GEMINI.md` + `.agents/`** guardrails, build **Core Feature #1** using a clean vertical slice, verify it at **`375px` mobile width**, and push a **live HTTPS URL** before leaving class!

---

## Part 1: Guided Setup — Project Folder & `.agents/` Guardrails (10 Minutes)

Follow along step-by-step with the instructor:

1. **Create a new Capstone folder** (e.g., `my-capstone-app`) and open it in **Google Antigravity**.
2. **Copy the Day 19 starter templates** into the project root:
   - Copy `capstone-spec-template.md` → rename to **`CAPSTONE_SPEC.md`**
   - Copy `capstone-GEMINI.md` → rename to **`GEMINI.md`**
3. **Install your Antigravity Skills & Hooks** inside `.agents/`:
   - Copy `shared-templates/skills/website-qa-check/SKILL.md` → `.agents/skills/website-qa-check/SKILL.md`
   - Copy `shared-templates/skills/security-audit/` (including `SKILL.md` and `references/`) → `.agents/skills/security-audit/`
   - Copy `shared-templates/hooks/hooks.json` → `.agents/hooks.json`
   - Copy `shared-templates/hooks/scripts/secret-guard.sh` and `change-logger.sh` → `.agents/scripts/`
4. **Make hook scripts executable** (Mac / Linux / Windows Git Bash):
   ```bash
   chmod +x .agents/scripts/*.sh
   ```
   > *Windows note:* Use **Git Bash** in the terminal so `.sh` hooks run smoothly.
5. **Create a `.gitignore` file** in the root:
   ```text
   .env
   .env.local
   *.pem
   .DS_Store
   ```
6. **Initialize Git & push to a new empty GitHub repo** (no README needed):
   ```bash
   git init
   git add .
   git commit -m "chore: capstone templates, skills, and hooks"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

---

## Part 2: Rapid Scope Drafting & Sign-Off (15 Minutes)

1. **Draft `CAPSTONE_SPEC.md`** *(Shortcut: open `Learning-Hub.html` → Student Handbook → **Interactive `CAPSTONE_SPEC.md` Builder & Scope Cutter** to pick a Track A/B preset, check your Scope Meter, and click **Copy**!)*:
   - Choose **Track A** (Workplace Tool) or **Track B** (Side-Income Business Site / Micro-App).
   - Write your **1-Sentence Pitch**: *"This helps [WHO] do [WHAT] without [PAIN POINT]."*
   - Lock **max 3 MVP Core Features** (move feature #4, #5, etc. into the **V2 Parking Lot**).
   - Pick only the stack you genuinely need: static + Web3Forms (no DB), `localStorage` (one device), or Supabase + Auth + RLS (multi-device/private).
2. **Customize Section 0 of `GEMINI.md`** (project name, track, primary accent hex, data/form integrations).
3. **Run Prompt 1 (Plan-Only Check)** from `student-notes.md` in Antigravity. Read its feedback—if it spots hidden complexity, trim right now!
4. **Get Rapid Scope Sign-Off** (2-min partner reality check + quick instructor thumbs-up), then commit:
   ```bash
   git add CAPSTONE_SPEC.md GEMINI.md
   git commit -m "docs: finalize signed-off capstone spec and GEMINI rules"
   git push
   ```

---

## Part 3: Sprint 1 Build Block 1 — Layout + Core Feature #1 (30 Minutes)

1. Start your local preview server inside your Capstone folder:
   ```bash
   python3 -m http.server 8000
   ```
   Open `http://localhost:8000` in **Google Chrome**.
2. Paste **Prompt 2** from `student-notes.md` into Antigravity to build **ONLY** the mobile-first skeleton and **Core Feature #1**.
3. Replace placeholder text with **real copy or 5 realistic sample rows** (anonymize sensitive workplace info).
4. Run your **60-Second Local Check**:
   - DevTools Console (`Cmd+Option+J` Mac / `Ctrl+Shift+J` Windows): **0 red errors**.
   - Device Toolbar at **`375px` width**: **0px horizontal scrolling**, buttons **`44px+` tall**.
   - Test **1 valid action** (Success state) and **1 blank/invalid action** (Error state).
   - If using user text input, test typing `<b>Hello</b>` — it must display as literal text!
5. **Save Point #1 (Commit & Push):**
   ```bash
   git add .
   git commit -m "feat: mobile-first layout and core feature 1"
   git push
   ```

---

## Part 4: Live Deploy & 5-Min Partner Check (10 Minutes)

1. **Publish your live HTTPS URL:**
   - **GitHub Pages:** Repo **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**. Wait 30–60 seconds and open `https://<your-username>.github.io/<your-repo>/`.
   - *(Or deploy to **Cloudflare Pages** if preferred.)*
2. **Swap URLs with a neighbor** and fill in **`sprint-1-checkpoint-card.md`** on a real phone or `375px` Chrome:
   - CSS & images load cleanly? *(If unstyled, remove leading `/` from `href="/styles.css"` or `src="/app.js"`!)*
   - Zero sideways wobble at `375px`?
   - Core Feature #1 works end-to-end + blank/bad input shows a friendly error?
   - Partner understands what your app does in 5 seconds?

---

## Part 5: Sprint 1 Build Block 2 — Fixes + Start Core Feature #2 (15 Minutes)

1. Fix any issues spotted on `sprint-1-checkpoint-card.md` first.
2. Paste **Prompt 4** from `student-notes.md` to start **Core Feature #2**:
   - *Track B:* Wire your **Web3Forms** contact/booking request form or quote breakdown.
   - *Track A:* Add `localStorage` persistence (or connect your first Supabase table with RLS).
3. Test Feature #1 + Feature #2 together at `http://localhost:8000`, then save and push:
   ```bash
   git add .
   git commit -m "feat: mobile fixes and sprint 1 progress on feature 2"
   git push
   ```
4. Wait ~45 seconds, hard-refresh your live URL (`Cmd/Ctrl + Shift + R`), and confirm it matches localhost!

---

## Done Checklist (Before Leaving Class)

- [ ] `CAPSTONE_SPEC.md` complete (<= 3 MVP features + V2 Parking Lot) and signed off
- [ ] `GEMINI.md` customized in project root + `.agents/` skills & hooks installed
- [ ] Core Feature #1 works end-to-end at `375px` with **0 red Console errors** and **0px sideways scroll**
- [ ] At least 1 Error/Empty state verified (no crash on blank/bad input)
- [ ] Committed & pushed to GitHub AND live over **HTTPS** (GitHub Pages or Cloudflare Pages)
- [ ] `sprint-1-checkpoint-card.md` completed with your live URL and partner feedback

---

## Take-Home Before Day 20 (20–30 Minutes)

Next class is **Day 20: Capstone Sprint 2, Peer Bug Bash & Final Audit**!
1. **Finish and commit Core Feature #2** so you arrive ready to build Core Feature #3 and polish.
2. **Gather final assets** for Feature #3 (favicon, real photos under 500 KB, Open Graph summary, optional Stripe Test Mode link, or sample CSV export fields).
3. **Confirm `.agents/skills/website-qa-check/` and `.agents/skills/security-audit/`** are in place—we run both live in Day 20 before **Day 21 Demo Day & Graduation**!
