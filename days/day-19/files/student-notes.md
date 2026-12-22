# Day 19 Student Notes: Capstone Kickoff & Sprint 1

Welcome to **Phase 5: Capstone & Side-Income Launch!** Over the next three classes (**Days 19–21**), you will combine everything from Phases 1–4 into one polished, mobile-friendly web project and demo it live on **Day 21 (Demo Day & Graduation)**.

Today we combine **Kickoff** (locking your small spec + guardrails) and **Sprint 1** (shipping Core Feature #1 to a live HTTPS URL!).

---

## 1. Choose Your Capstone Track

| Track | Best For | Example Projects | Right-Sized Stack |
| :--- | :--- | :--- | :--- |
| **Track A: Workplace Productivity Tool** | Saving yourself or your team 30+ min/week from messy spreadsheets or paper logs | Ops Shift Handover Log, Client Onboarding Checklist, PTO/Expense Estimator, Team SOP Quiz, Inventory Quick-Logger | HTML/CSS/JS + GitHub Pages (`localStorage` or Supabase + Auth + RLS) |
| **Track B: Side-Income Business Website or Micro-App** | Building a client-ready site or niche calculator you could sell for \$400–\$1,200 | Local Clinic Booking Site, Neighborhood Bakery/Tutor Page, Freelance Quote Calculator, Niche Directory | HTML/CSS/JS + GitHub Pages or Cloudflare Pages + Web3Forms (+ optional Stripe Test Link) |

> **Golden Rule:** Keep it clean **HTML + CSS + vanilla JavaScript** (zero bundlers, zero build errors, deploys in 60 seconds).

---

## 2. Two Core Analogies That Help You Ship

### Analogy A: Restaurant Menu vs. Everything Buffet (*The Rule of 1-3-1*)
A beloved taco stand serves **3 amazing tacos** fast and hot. A 400-item diner buffet serves lukewarm food. Before coding, lock in:
- **1 Target User** (specific: *"a busy dental receptionist checking inquiries"*, not *"everyone"*)
- **3 Core MVP Features (Max)** — anything beyond 3 moves into your **V2 Parking Lot**
- **1 Complete Mobile Workflow** — clickable start-to-finish on a `375px` phone screen

### Analogy B: Lego Bricks & Save Points (*The 4-Step Sprint Loop*)
Never ask Antigravity for your whole app in one giant prompt. Repeat this fast loop:
1. **Slice:** Ask for *only* 1 feature brick (e.g., Core Feature #1 from `CAPSTONE_SPEC.md`).
2. **Inspect:** Open `http://localhost:8000` → check Console (`F12`) for red errors + Mobile Toolbar (`375px`) + `44px+` buttons + 4 UI states (Loading, Empty, Error, Success).
3. **Fix:** Paste the exact symptom or Console error back into Antigravity for the smallest fix.
4. **Save Point:** `git add . && git commit -m "feat: working feature 1" && git push` **before** building Feature #2!

---

## 3. Your Safety Net (Set Up Once Before Coding)

| File / Folder | What It Protects |
| :--- | :--- |
| **`CAPSTONE_SPEC.md`** | Locks your 1-sentence pitch, 3 MVP features, acceptance checks, and V2 Parking Lot |
| **`GEMINI.md`** | Always-on rules: brand palette, `375px` mobile, `44px+` tap targets, 4 UI states, `textContent` safety |
| **`.agents/skills/website-qa-check/`** | Reusable QA checklist (we run it fully on Day 20!) |
| **`.agents/skills/security-audit/`** | Pre-launch security scan for secrets, XSS, and Supabase RLS |
| **`.agents/hooks.json` + `.agents/scripts/`** | Automatic `secret-guard.sh` (`PreToolUse`) + `change-logger.sh` (`PostToolUse`) |

> **GitHub Pages Path Gotcha:** Always use **relative paths with NO leading slash**:  
> Good: `<link rel="stylesheet" href="styles.css">` and `<script type="module" src="app.js"></script>`  
> Avoid: `<link rel="stylesheet" href="/styles.css">` (breaks on `username.github.io/repo-name/`!)

---

## 4. Copy-Paste Prompts for Day 19

### Prompt 1: Plan-Only Spec & Scope Check (Run BEFORE Coding!)
```text
Read CAPSTONE_SPEC.md and GEMINI.md. Do NOT write any HTML, CSS, or JS code yet.
1. Summarize my 1 target user and 3 core MVP features in plain English.
2. List the exact files you plan to create (clean HTML, CSS, vanilla JS, relative paths).
3. Flag any hidden complexity that feels too big for Day 19 + Day 20, and suggest what to move to V2.
```

### Prompt 2: Build Skeleton + Core Feature #1 (Sprint 1 Brick 1)
```text
Read CAPSTONE_SPEC.md and GEMINI.md.
Build ONLY the clean mobile-first HTML/CSS layout and Core Feature #1.
Requirements:
- Clean HTML, CSS variables, and vanilla JS with relative file paths (no leading slash).
- Fits cleanly at 375px width with zero horizontal scroll and 44px+ tap targets.
- Handle Loading, Empty, Error, and Success states where relevant, using textContent for user text.
- Do NOT build Core Feature #2 or #3 yet. Tell me how to test Core Feature #1 at http://localhost:8000.
```

### Prompt 3: Fix a Console Error or Mobile Issue
```text
I tested at http://localhost:8000 in Chrome at 375px width and found this issue:
[Paste the exact red Console error OR describe the mobile bug]
Explain what caused it in 1–2 plain sentences and apply the smallest fix without changing unrelated code.
```

### Prompt 4: Start Core Feature #2 (After Committing Feature #1!)
```text
Core Feature #1 is tested, committed, and live. Now let's build Core Feature #2 from CAPSTONE_SPEC.md following all rules in GEMINI.md.
Keep existing working code intact, use relative paths and textContent, and tell me how to test both Feature #1 and Feature #2 afterward.
```

---

## 5. Quick Recovery If Code Gets Tangled

Don't stack prompts on top of broken edits! Ask Antigravity:
> *"Show me `git status` and help me safely discard uncommitted broken edits back to my last working commit so we can try a smaller 1-feature prompt."*

---

## 6. Key Terms to Remember

- **MVP (Minimum Viable Product):** The smallest complete version that delivers real value without dead buttons or half-built pages.
- **Scope Creep:** Adding "just one more tiny feature" mid-sprint until nothing works cleanly. Cure: write it in the **V2 Parking Lot**.
- **Vertical Slice:** One small feature built end-to-end (UI + logic + error check + Git save point) before starting the next.
- **Relative Path:** `styles.css` instead of `/styles.css` so GitHub Pages subfolders find your CSS, JS, and images.

> **Next Class — Day 20:** Finish **Core Feature #3**, run a **30-minute Peer Bug Bash**, and pass full `website-qa-check` + `security-audit` scans before **Day 21 Demo Day & Graduation**!
