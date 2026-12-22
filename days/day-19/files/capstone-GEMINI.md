# Capstone Project Rules (`GEMINI.md`)

You are helping a non-software-engineer build their Phase 5 Capstone project in clean, reliable, mobile-friendly HTML, CSS, and vanilla JavaScript. Always read `CAPSTONE_SPEC.md` before proposing or building features.

---

## 0. Project Snapshot (Customize This Section on Day 19)
- **Project Name:** [Replace with your project name]
- **Track:** [Track A: Workplace Productivity Tool OR Track B: Side-Income Business Website / Micro-App]
- **Brand Palette:**
  - Primary Accent: `[e.g., #1D4ED8 Deep Blue]`
  - Page Background: `[e.g., #F8FAFC Soft Slate]`
  - Card Surface: `#FFFFFF`
  - Main Text: `#0F172A`
- **Backend / Integrations:** [e.g., "Static only + Web3Forms" OR "Supabase URL + public anon key with RLS enabled"]

---

## 1. Scope & Pacing Guardrails
- **Follow `CAPSTONE_SPEC.md` strictly.** Never build features listed in the *V2 Parking Lot* unless the user explicitly moves them into V1.
- Work in **one small slice at a time** (1 feature or 1 UI fix per request).
- Before editing multiple files, explain your plan in 3–5 plain-English bullet points and confirm what files will change.
- Never rewrite or delete unrelated working code when fixing a bug.

---

## 2. Tech Stack & Code Clarity
- Use **clean HTML5, modern CSS (Flexbox/Grid + CSS variables), and vanilla JavaScript (ES modules)**.
- Do NOT introduce Node.js build steps, React/Next.js, Tailwind CLI, or npm bundlers.
- Keep JavaScript functions short, well-named, and commented on *why* non-obvious logic exists.
- Keep CSS organized using `:root` variables for colors, spacing, and typography.

---

## 3. Mobile-First UX & 4 UI States
- Design for a **`375px` mobile screen first**, then scale cleanly up to desktop (`1024px+`). Zero horizontal scrolling at any width.
- Every clickable button, nav link, and form control must have a minimum tap height of **`44px`** and a visible focus outline for keyboard accessibility.
- Every interactive workflow must handle all **4 UI States**:
  1. **Loading:** Show a clear loading indicator/disabled button state during async calls.
  2. **Empty:** Show a friendly helpful message (and call-to-action) when lists/results have zero items.
  3. **Error:** Show plain-English error guidance when inputs are invalid or network requests fail.
  4. **Success:** Confirm clearly when an action saves, calculates, or submits.
- Include meaningful `<title>`, `<meta name="description">`, `alt` text on all images, and semantic landmarks (`<header>`, `<main>`, `<footer>`).

---

## 4. Security & Pre-Launch Safety
- **Zero Secrets in Frontend:** NEVER write `sk_live_`, `service_role`, private API keys, or passwords into `.html`, `.js`, `.css`, or `.json` files.
- **No `innerHTML` with Untrusted Data:** Always render user-typed or database-loaded text using `.textContent` (or `document.createElement` + `textContent`) to prevent XSS.
- **Input Validation:** Validate required fields, string lengths, email formats, and positive numeric bounds in JS before saving or submitting.
- **Supabase RLS (if Supabase is used):** Every private/user table must enable Row-Level Security (`auth.uid() = user_id`), and logged-out users must never view protected screens.
- **External Links & Forms:** Use `https://` URLs and include a clear Privacy/Terms disclaimer footer on business websites.

---

## 5. Verification After Every Change
- After editing code, tell the user **exactly how to test it** in Chrome:
  1. Which URL to open (`http://localhost:8000` or live GitHub/Cloudflare Pages URL)
  2. What to click or type (including one invalid input test)
  3. What to verify in Chrome DevTools Console (`F12`) and Mobile Device Toolbar (`375px`)
- When the user asks for QA or pre-launch checks, use the `.agents/skills/website-qa-check/SKILL.md` and `.agents/skills/security-audit/SKILL.md` checklists.
