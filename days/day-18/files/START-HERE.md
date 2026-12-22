# Day 18 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 18: Custom Domains, Stripe Payments & Launch — Phase 4 Finale (21-Day Course)**!  
This folder contains everything you need to deploy a static site over HTTPS on Cloudflare Pages or Vercel, wire a safe **Stripe Test Mode Payment Link**, add a **Privacy Policy + Terms of Service** footer, and pass a real pre-launch check.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

> [!IMPORTANT]
> **15-Minute Take-Home Before Day 19 (Capstone Kickoff & Sprint 1)!**  
> Next class kicks off **Phase 5: Capstone & Side-Income Launch (Days 19–21)**! Before **Day 19**, spend **15 minutes** drafting a 1-page **`CAPSTONE_SPEC.md`** answering:
> 1. **Track:** Workplace Productivity Tool *or* Side-Income Site / Micro-App.
> 2. **Who** is it for, and **what** problem does it solve?
> 3. **What** is the 1 must-have workflow (MVP) that must work on Demo Day?
> 4. **Which** 2–3 course tools will you reuse (e.g., `GEMINI.md`, Supabase, PWA, Stripe Test Payment Link)?

---

## What Each File Is For & How to Use It

| File | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive DNS Explainer**, a **Stripe Test-Mode Button & Legal Footer Generator** (with live `test_` safety warning!), and a **5-Tab Launch Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text viewer for DNS (`A`/`CNAME`), test card `4242`, copy-paste Prompts A & B, and the Day 19 spec checklist. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Launch Guide** | Follow top to bottom to deploy to Cloudflare Pages/Vercel, create a Stripe `test_` link, add `thank-you.html` & legal pages, push, and run a live `4242` test checkout. |
| **`launch-checklist.md`** | **Reusable Pre-Launch Audit Checklist** | Check off every item on your live `https://` URL before sharing any site with coworkers, users, or paying clients. |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Try the **Interactive DNS Explainer** in Section 1 and the **Stripe Test-Mode Button & Legal Footer Generator** in Section 4 (notice how it warns you if `test_` is missing!).

2. **Deploy & Create a Stripe Test Payment Link:**
   - Connect your **Day 9 Business Website**, **Day 15/16 App**, or a 1-page Lifeboat site to **Cloudflare Pages** (`Framework: None`) or **Vercel** (`Framework: Other`).
   - In Stripe, turn **Test mode ON**, create 1 product, set **After payment → Redirect** to `https://YOUR-SITE/thank-you.html`, and copy your `https://buy.stripe.com/test_...` link.

3. **Follow `tutorial-and-exercise.md` & Run `launch-checklist.md`:**
   - Add the Checkout button, `thank-you.html`, `privacy.html`, `terms.html`, and real contact email.
   - Run `git push`, wait ~30 seconds, test checkout live with card **`4242 4242 4242 4242`** (`12/28`, CVC `424`), and check off every item in `launch-checklist.md`.

4. **Finish Your 15-Minute Day 19 Capstone Spec (`CAPSTONE_SPEC.md`):**
   - Spend 15 minutes drafting your 1-page `CAPSTONE_SPEC.md` so you arrive at **Day 19: Capstone Kickoff & Sprint 1** ready to build right away!

---

## Quick Troubleshooting

- **`4242` card gets declined?** Check your URL — if `test_` is missing after `buy.stripe.com/`, Stripe is in Live Mode! Toggle Test Mode ON and recreate the link.
- **Build failed looking for `package.json`?** Plain HTML/CSS/JS needs no build step: set Framework Preset to **`None` / `Other`**, Build Command **blank**, Output Directory **`.`**.
- **`404 Not Found` after paying?** Make sure lowercase `thank-you.html` exists in your repo root and has been pushed to GitHub.
- **Custom domain shows old site or "Pending SSL"?** Normal DNS propagation takes 10–30 minutes; check on phone cellular data and confirm no `https://` prefix in the CNAME value.
