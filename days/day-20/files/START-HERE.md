# Day 20 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 20: Capstone Sprint 2, Peer Bug Bash & Final Audit** (Phase 5, Week 2 of 3 in our **21-day course**)!  
Tonight is **Feature Freeze & Hardening Night**: you stress-test your **Day 19** live HTTPS URL with fresh peer eyes, pass both `website-qa-check` and `security-audit` Skills, and lock a rock-solid Capstone ready for **Day 21: Side-Income Playbook, Demo Day & Graduation**.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive Peer Bug Report Builder & 6-Item Readiness Checklist** and a **5-Tab Bug Bash Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Audit Prompts** | Open in Google Antigravity or any text viewer for the 6-Point Attack Checklist, copy-paste QA & Security prompts, and Feature Freeze rules. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Guide** | Follow from top to bottom during the 30-min "Swap & Break" Bug Bash and 50-min Fix & Security Hardening Sprint. |
| **`peer-bug-report-template.md`** | **Ready-to-Use Bug Bash Worksheet** | Fill out **3 structured bug reports** (Title, Severity, 3 Steps, Expected vs. Actual) for your partner during Round 3! |

---

## Recommended 4-Step Order Tonight

1. **Swap Live HTTPS URLs (`https://...` Only!):**
   - Post your **Day 19** live HTTPS URL in class chat—never test `localhost`.
   - Open your partner's live link on your **real phone** AND **Chrome DevTools (`F12` → Console)**.

2. **Run the 30-Minute "Swap & Break" Bug Bash:**
   - **12 min:** Test your partner's app silently using the 6-Point Attack Checklist.
   - **12 min:** Switch roles—stay 100% silent while they test yours!
   - **6 min:** Send 3 crisp bug reports using `peer-bug-report-template.md` (or the **Interactive Peer Bug Report Builder** inside `Learning-Hub.html` → Student Handbook!).

3. **Run the Two-Gate Final Audit (50 Minutes):**
   - Fix **Must-Fix** peer bugs first (move unstarted Feature #3 ideas to your V2 Parking Lot).
   - Run **`website-qa-check`** (Day 11 Skill) and fix all Must-Fix items.
   - Run **`security-audit`** (Day 17 Skill) and clear **100% of CRITICAL & HIGH** findings.
   - Commit, `git push`, wait ~60s, and **hard-refresh your live HTTPS URL on your phone** (0 Console errors!).

4. **Lock Feature Freeze & Track Your 6-Item Readiness Bar:**
   - Open `Learning-Hub.html` → **Student Handbook** → **Section 4** and check off all **6 Pre-Demo Readiness** boxes!

---

## 3-Minute Demo Day Rehearsal Prep (Required Before Day 21!)

> **Next & Final Class — Day 21: Side-Income Playbook, Demo Day & Graduation**  
> *(30-min Freelance Playbook + 90-min Live Showcase!)*
>
> 1. **Keep the Feature Freeze!** Do NOT add risky new features between Day 20 and Day 21.
> 2. **Post your Live HTTPS URL in class chat before Day 21 starts** so classmates can click along on phones.
> 3. **Time yourself twice out loud** using the **4-Beat Demo Clock** (3 minutes total, **no slides required**—just click your live HTTPS URL!):
>    - **Beat 1 · Hook (`0:00 – 0:30`):** Who is this app for, and what frustrating problem does it solve?
>    - **Beat 2 · Live Click-Through (`0:30 – 2:00`):** Demo 1–2 working core features live on your HTTPS URL.
>    - **Beat 3 · QA / Security Win (`2:00 – 2:35`):** Share 1 real bug or security risk caught during Bug Bash or `security-audit`—and how you hardened it.
>    - **Beat 4 · Next Step (`2:35 – 3:00`):** Name 1 V2 idea you parked safely (or who you'll pitch/use this app with next month!).
> 4. **Optional (Track B):** Jot down 1 real local business category (e.g., bakery, tutor, clinic, contractor) to use during the Day 21 Side-Income Playbook!

---

## Quick Troubleshooting

- **Tested `localhost` by mistake?** Always swap public `https://` links and double-check image filename capitalization (`Hero.JPG` vs. `hero.jpg`).
- **Pushed fixes aren't showing on your phone (Day 16 PWA)?** Bump `CACHE_NAME` inside `sw.js`, re-push, wait 60s, and hard-refresh!
- **`security-audit` mentioned your Supabase `anon` key?** Public `URL` + `anon` key *belong* in frontend JS—just confirm **RLS is enabled** (`auth.uid() = user_id`) and `service_role` is NEVER exposed.
