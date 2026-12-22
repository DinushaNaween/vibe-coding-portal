# Day 11 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 11: Agent Skills (`.agents/skills/*/SKILL.md`) — Phase 2 Pillar 2**!  
This folder contains everything you need to package repeatable, multi-step checklists into reusable **Agent Skills** that Google Antigravity pulls off the shelf only when needed—starting with `website-qa-check` and a template for your own custom Skill.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive `SKILL.md` Builder & Trigger Checker** and a **5-Tab Skill Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text viewer for a quick recap of Progressive Disclosure, YAML frontmatter rules, and copy-paste prompts. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow from top to bottom to install `website-qa-check` on your Day 9 site, fix at least 2 findings, build 1 custom Skill, and commit to Git. |
| **`website-qa-check/SKILL.md`** | **Ready-to-Use 6-Step QA Skill** | **Copy** this folder into `.agents/skills/website-qa-check/` inside your project root so the file sits at `.agents/skills/website-qa-check/SKILL.md`. Keep this copy clean as a backup! |
| **`skill-template/SKILL.md`** | **Starter Template for Custom Skills** | **Copy** and rename the folder (lowercase + hyphens!) to `.agents/skills/<your-skill-name>/SKILL.md` when building your own workflow. |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Try the **Interactive `SKILL.md` Builder & Trigger Checker** in Section 4 to test the 4 presets (`website-qa-check`, `mobile-thumb-audit`, `client-handoff-doc`, `copy-clarity-check`) and test your own natural-language trigger prompts.

2. **Install `website-qa-check` Into Your Project:**
   - Open your **Day 9 Local Business Website** folder (or Day 10 Habit Tracker).
   - Create the exact nested path `.agents/skills/website-qa-check/` (both folders **plural**!).
   - Copy `website-qa-check/SKILL.md` inside it (confirm uppercase `SKILL.md` and `---` on line 1).

3. **Follow `tutorial-and-exercise.md` in Order:**
   - Verify discovery first (read-only): *"List the project skills you detect right now without editing any files."*
   - Trigger naturally: *"Please QA and inspect my website before I share it with customers."*
   - Fix at least **2 findings**, verify both in Chrome (`375px` mobile + desktop), build **1 custom Skill** from `skill-template/SKILL.md`, test it with a natural prompt, and commit to Git.

4. **Run QA on Your Habit Tracker Too (Take-Home):**
   - Copy `.agents/skills/website-qa-check/SKILL.md` into your **Day 10 Habit Tracker** folder, run a QA check, fix any **Must Fix** / **Should Fix** items, and push both repos (`day-09` and `day-10`) to GitHub.

---

## Quick Troubleshooting & Next-Class Prep

- **Antigravity says it sees zero project skills?** Check for singular `.agent/skill/` typos or hidden `.txt` extensions (`SKILL.md.txt`). Exact path must be `.agents/skills/<skill-name>/SKILL.md`.
- **YAML error warning?** Check that line 1 starts with `---` (zero blank lines above!), `name:` is lowercase with hyphens only, and `description:` uses `>-` (or quotes) if it contains a colon (`:`).
- **Day 12 Prep (Agent Hooks):** No new accounts needed! Think of **1 mistake you never want Antigravity to make** on your projects—like accidentally saving a secret API key or deleting an important file.
