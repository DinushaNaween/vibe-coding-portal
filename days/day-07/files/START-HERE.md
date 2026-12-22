# Day 7 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 7: Structured Prompting & Debugging (Phase 1 Kickoff)**!  
This folder contains everything you need to upgrade your simple Day 6 calculator into a reliable, validated, mobile-friendly utility with saved history—using the **3-Part Prompt Formula**, **`SPEC.md` blueprints**, and **Chrome DevTools debugging**.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

> **MANDATORY 5-Minute Take-Home Before Day 8:**  
> Go to **[https://github.com](https://github.com)** and create a **free GitHub account** (verify your email and save your login!). Next week we publish your Day 7 calculator live on the real internet—doing this ahead of time saves 30 minutes of class!

---

## What Each File Is For & How to Use It

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive 3-Part Prompt & `SPEC.md` Builder** and a **5-Tab Debugging Helper**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Templates** | Quick recap of the 3-Part Prompt Formula, `SPEC.md`, Chrome Console shortcuts, and the 1-Error-at-a-Time fix prompt. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow top-to-bottom to build Step 1 → Step 2 (Validation) → Step 3 (`localStorage` History), run the 5-point Break-It Drill, and sign up for GitHub. |
| **`SPEC.example.md`** | **3 Ready-to-Use Blueprints** | Copy Example A (*Bill & Tip Splitter*), Example B (*Freelance Invoice & Tax*), or Example C (*Calculator with History*) as your `SPEC.md`! |
| **`day-06-calculator-starter/index.html`** | **Clean Day 6 Lifeboat Starter** | **Do not edit inside `day-06-calculator-starter/` directly.** Copy `index.html` into a fresh `day-07-calculator/` folder so you always keep a clean backup! |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and try the **Interactive 3-Part Prompt & `SPEC.md` Builder** inside Section 4.

2. **Set Up Your Clean Project Folder:**
   - Create a fresh folder named `day-07-calculator/`.
   - Copy your working Day 6 `index.html` (or `day-06-calculator-starter/index.html`) into `day-07-calculator/index.html`.
   - Copy your chosen blueprint from `SPEC.example.md` into `day-07-calculator/SPEC.md` and open the folder in **Google Antigravity**.

3. **Follow `tutorial-and-exercise.md` One Step at a Time:**
   - Send the **Plan-Only Prompt** first (*"Do NOT edit any files yet"*).
   - Build Step 1 → test → Step 2 (validation & `375px` mobile) → test → Step 3 (`localStorage` history + `textContent`) → test!
   - Run all 5 checks in the **Break-It QA Drill** with Chrome Console (`Cmd+Opt+J` / `Ctrl+Shift+J`) open.

4. **Sign Up for GitHub Before Day 8:**
   - Create your free account at [https://github.com](https://github.com), verify your email, and optionally check `git --version` in your terminal (or install GitHub Desktop).

---

## Quick Troubleshooting

- **Chrome didn't update after editing?** Press `Cmd+S` / `Ctrl+S` in Antigravity, check you opened the right folder's `index.html`, and hard refresh (`Cmd+Shift+R` / `Ctrl+Shift+R`).
- **Display says `NaN` or `Infinity`?** Ask Antigravity to validate blank, negative, and zero inputs *before* calculating and show a friendly inline error.
- **Nothing happens on click?** Press `Cmd+Option+J` (Mac) or `Ctrl+Shift+J` (Windows), copy the **red error line**, and paste it into Antigravity using the 1-Error-at-a-Time Prompt.
