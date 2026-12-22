# Day 12 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 12: Agent Hooks (`.agents/hooks.json`) — Phase 2 Pillar 3**!  
This folder contains everything you need to put automatic, unbreakable safety gates and audit logs around Google Antigravity so dangerous commands and leaked API keys are blocked **before** they ever happen.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File & Folder Is For

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive `PreToolUse` Security Gate Simulator** (7 presets + custom mode) and a **5-Tab Hook Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Contract Recap** | Open in Google Antigravity or any text viewer for a quick recap of the 6 lifecycle events, `.agents/` working directory rule, and camelCase JSON `stdin`/`stdout`. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Lab Guide** | Follow from top to bottom to install both hooks into your Day 10 Habit Tracker, run terminal smoke tests, trigger live logging & blocking, and add 1 custom rule. |
| **`hooks.json`** | **Ready-to-Use Starter Hook Config** | **Copy** this file to **`.agents/hooks.json`** inside your project folder. Wires `"secret-guard"` (`PreToolUse`) and `"change-logger"` (`PostToolUse`). |
| **`scripts/`** | **Starter Executable Hook Scripts** (`secret-guard.sh`, `change-logger.sh`) | **Copy** this entire folder to **`.agents/scripts/`** inside your project folder, then run `chmod +x .agents/scripts/*.sh` (keep this copy clean as a backup!). |
| **`hook-test-inputs.md`** | **Safe Terminal Smoke-Test Payloads** | Copy-paste JSON commands to test `allow`, `deny` (`sk_live_...`, `--force`), and `PostToolUse` logging directly from inside `.agents/`. |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Play with the **Interactive `PreToolUse` Security Gate Simulator** in Section 4—try all 7 presets and change `app.js` to `notes.md` to see how `.md`/`.sh` files are safely skipped.

2. **Install Hooks Into Your Project Folder:**
   - Open your **Day 10 Habit Tracker** (or **Day 9 Local Business Website**) folder.
   - Create `.agents/` and copy:
     - `hooks.json` → `.agents/hooks.json`
     - `scripts/secret-guard.sh` → `.agents/scripts/secret-guard.sh`
     - `scripts/change-logger.sh` → `.agents/scripts/change-logger.sh`
   - Run `chmod +x .agents/scripts/*.sh` from the project root (**Windows:** run this inside **Git Bash** or WSL, not PowerShell).

3. **Follow `tutorial-and-exercise.md` in Order:**
   - Run the terminal smoke tests from inside `.agents/` using `hook-test-inputs.md` (`allow` on safe HTML, `deny` on fake `sk_live_...`).
   - Trigger `change-logger.sh` with a harmless edit and inspect `.agent-change-log.txt`.
   - Watch `secret-guard.sh` block a dummy `sk_live_` write to `test-config.js` live in Antigravity!
   - Add **1 custom rule** (e.g., `"ask"` on `rm `, block hardcoded `password = "..."`, or block `git reset --hard`), re-test in terminal, and commit `.agents/` to Git.

4. **Protect Your Day 9 Site (Take-Home):**
   - Copy `.agents/hooks.json` and `.agents/scripts/` into your **Day 9 Local Business Website** folder, run `chmod +x .agents/scripts/*.sh`, commit, and push to GitHub so future edits stay protected.

---

## Quick Troubleshooting & Next-Class Prep

- **`Permission denied` when running a hook?** You forgot the executable bit! Run `chmod +x .agents/scripts/*.sh` from your project root (or check with `ls -l .agents/scripts/`).
- **`No such file or directory`?** Antigravity runs commands from inside **`.agents/`**—keep scripts at `.agents/scripts/` and reference them as `./scripts/secret-guard.sh` inside `.agents/hooks.json`.
- **JSON parse error?** Remove any stray `echo` or debug `print()` writing to `stdout`. Debug messages must go to `stderr` (`>&2`).
- **Windows PowerShell errors on `.sh` or `<<'EOF'`?** Open your Antigravity terminal in **Git Bash** (installed with Git on Day 8) or WSL, and run `python3 --version` once to confirm Python 3 works.
- **Day 13 Prep (MCP Servers):** No new account sign-ups needed—just make sure **Google Chrome** is up to date for plugging in our first live MCP Server!
