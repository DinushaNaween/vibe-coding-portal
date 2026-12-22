# Day 19 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 19: Capstone Kickoff & Sprint 1** — **Phase 5, Week 1 of 3** in our 21-day course!  
This folder contains everything you need to scope a sharp 1-page Capstone project, wire your Antigravity safety net, build **Core Feature #1**, and deploy a **live HTTPS URL** ready for **Day 20 (Sprint 2 & Peer Bug Bash)** and **Day 21 (Demo Day & Graduation)**.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online previews show raw HTML code instead of the interactive app. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (single file, offline) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class deck (`←`/`→` to step, `G` grid, `S` notes, `F` fullscreen).<br>• **Student Handbook:** 5 plain-English sections featuring an **Interactive 1-Page `CAPSTONE_SPEC.md` Builder & Scope Cutter** and a **5-Tab Sprint 1 Debugger**.<br>• **Quick Reference Card:** Printable 1–2 page cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Summary & Copy-Paste Prompts** | Keep open during sprints for the Rule of 1-3-1, 4-Step Sprint Loop, relative-path warning, and Prompts 1–4. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Build Lab** | Follow Parts 1–5 to set up `.agents/`, earn Scope Sign-Off, build Core Feature #1, deploy live HTTPS, run the partner check, and start Feature #2. |
| **`capstone-spec-template.md`** | **Starter 1-Page Spec Template** | Copy to your project root as **`CAPSTONE_SPEC.md`** (or generate a custom version right inside `Learning-Hub.html`!). |
| **`capstone-GEMINI.md`** | **Starter Project Rulebook** | Copy to your project root as **`GEMINI.md`** and fill in Section 0 (name, track, accent color, integrations). |
| **`sprint-1-checkpoint-card.md`** | **5-Minute Live URL Partner Card** | Swap live HTTPS links with a classmate, test on a phone or `375px` Chrome, and capture your 1-sentence gut check. |

---

## Recommended 4-Step Flow to Finish Strong Today

1. **Scope Without Bloat (`Learning-Hub.html` → Handbook Section 4):**
   - Pick a preset (`Ops Shift Handover Log`, `Local Clinic Booking Site`, `Freelance Quote Calculator`, or `Custom`).
   - Keep **max 3 Core MVP Features** and click **Cut to V2** on any extras until the **Scope Meter** turns green.
   - Click **Copy CAPSTONE_SPEC.md** and save it in your new project root.

2. **Install Your Safety Net (Part 1 of `tutorial-and-exercise.md`):**
   - Copy `capstone-GEMINI.md` → `GEMINI.md`, install `.agents/skills/` (`website-qa-check` + `security-audit`) and `.agents/hooks.json` + `.agents/scripts/`.
   - Run `chmod +x .agents/scripts/*.sh`, create `.gitignore` (`.env`, `.env.local`, `*.pem`, `.DS_Store`), and push to an empty GitHub repo.

3. **Build One Lego Brick & Deploy Live (Parts 3–4):**
   - Run the **Plan-Only Check** first, then build **ONLY Core Feature #1** with relative paths (`href="styles.css"`, **no leading `/`**).
   - Inspect at `http://localhost:8000` (`375px` + DevTools Console `F12` = **0 red errors**), commit, and turn on **GitHub Pages** (`Settings → Pages → main / root`).
   - Run your 5-minute partner check using `sprint-1-checkpoint-card.md`!

4. **Take-Home Prep for Day 20 (Sprint 2, Peer Bug Bash & Final Audit):**
   - Finish and commit **Core Feature #2** before next class so you arrive ready for Core Feature #3, the **30-min Peer Bug Bash**, and full `website-qa-check` + `security-audit` scans!

---

## Quick Troubleshooting

- **Blank/unstyled site on GitHub Pages?** Check `index.html` for leading slashes like `href="/styles.css"` or `src="/app.js"` and switch to relative paths (`styles.css`, `app.js`). Wait 45s and press `Cmd/Ctrl + Shift + R`.
- **Hooks say `Permission denied`?** Run `chmod +x .agents/scripts/*.sh` (on Windows, use **Git Bash**).
- **`secret-guard.sh` blocked an edit?** Check if you pasted a real `sk_live_` or `service_role` key—the hook just protected your repo!
- **Next Class:** **Day 20 — Capstone Sprint 2, Peer Bug Bash & Final Audit** · **Finale:** **Day 21 — Side-Income Playbook, Demo Day & Graduation!**
