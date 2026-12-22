# Capstone Project Specification (`CAPSTONE_SPEC.md`)

> Complete this 1-page spec **before** asking Antigravity to write application code. Keep MVP scope ruthlessly small so you ship a polished, bug-free project on Demo Day.

---

## 1. Project Identity
- **Builder Name:** [Your Name]
- **Project Name:** [e.g., "BrightSmile Dental Intake Site" or "Ops Shift Handover Log"]
- **Track:** [ ] Track A — Workplace Productivity Tool   |   [ ] Track B — Side-Income Business Site / Micro-App
- **1-Sentence Pitch:** This helps **[target user]** **[accomplish specific goal]** without **[current frustration or manual mess]**.

---

## 2. Target User & Real-World Context
- **Primary User:** [Be specific, e.g., "An independent physiotherapist's prospective patients browsing on their phone"]
- **Where They Use It:** [ ] Mostly Mobile (`375px`)   |   [ ] Mostly Desktop   |   [ ] Both equally
- **How It Saves Time or Makes Money:** [1–2 sentences]

---

## 3. MVP Scope (Maximum 3 Core Features)

| # | Core Feature | Why It Matters | Status |
| :--- | :--- | :--- | :--- |
| **1** | [Core feature #1 — the #1 reason the app exists] | [User value] | [ ] Sprint 1 |
| **2** | [Core feature #2 — essential supporting action] | [User value] | [ ] Sprint 1 / 2 |
| **3** | [Core feature #3 — finishing touch, e.g., form submission, export, or filter] | [User value] | [ ] Sprint 2 |

---

## 4. Plain-English Acceptance Criteria (How We Know It Works)

Write 4–5 testable checks (you will test these during Day 19 Sprint 1 & Day 20 Bug Bash):
1. **Happy Path:** When a user opens the page on a `375px` phone screen and completes [Core Action], they immediately see [Expected Result] with zero horizontal scrolling.
2. **Validation / Error State:** When a user submits empty or invalid input (e.g., blank email or negative number), a clear red/friendly message explains what to fix without crashing.
3. **Empty / Loading State:** When there are no saved items yet (or while data loads from Supabase), the user sees a helpful empty-state message or loading indicator instead of a blank box.
4. **Persistence / Delivery:** [Saved items survive page refresh in `localStorage`/Supabase] OR [Contact form sends a real confirmation message via Web3Forms].
5. **Security & Privacy:** No secret keys exist in frontend files; user-entered text renders safely via `textContent`; private database tables enforce Row-Level Security (`auth.uid() = user_id`).

---

## 5. Tech Stack & Hosting Plan (Pick Only What You Actually Need)

- **Frontend:** Clean HTML + CSS + Vanilla JS (`index.html`, `styles.css`, `app.js`)
- **Hosting:** [ ] GitHub Pages   |   [ ] Cloudflare Pages
- **Data Storage:** [ ] None (static site)   |   [ ] Browser `localStorage`   |   [ ] Supabase Database
- **User Login:** [ ] None needed   |   [ ] Supabase Auth (email/password or magic link)
- **Contact Form:** [ ] None   |   [ ] Web3Forms / Formspree
- **Mobile PWA:** [ ] No   |   [ ] Yes (`manifest.json` + `sw.js` installable icon)
- **Test Checkout:** [ ] No   |   [ ] Stripe Payment Link (Test Mode only)

---

## 6. Out of Scope — V2 Parking Lot (Do NOT Build Before Demo Day!)

List 3+ tempting features you are intentionally saving for *after* Day 21 (Demo Day & Graduation):
1. [e.g., Multi-user admin roles or team permission matrix]
2. [e.g., Automated email/SMS reminders or third-party calendar sync]
3. [e.g., Dark mode switcher, PDF invoice generator, or analytics dashboard]

---

## 7. Instructor Scope Sign-Off
- **Reviewed By:** ________________________   **Date:** ____________
- **Approved MVP Adjustment Notes:** [Any feature moved to V2 or simplified]
