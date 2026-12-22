# Day 13 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 13: MCP Servers (`mcp_config.json`) — Phase 2 Finale**!  
This folder contains everything you need to connect Google Antigravity to external tools — starting with a live **Google Chrome** tab via **Chrome DevTools MCP** — using the **"USB-C for AI"** standard.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

> **MANDATORY 5-MINUTE TAKE-HOME BEFORE DAY 14 (Phase 3 Kickoff!):**  
> Before next week's class (**Day 14: Adding Memory with Databases**), create a **free Supabase account** at **[https://supabase.com](https://supabase.com)**:
> 1. Click **Start your project / Sign Up**.
> 2. Easiest path: click **Continue with GitHub** (using your GitHub account from Day 7/8!).
> 3. **Confirm your email address** and verify you can reach the Supabase Dashboard.
> *(No credit card required — the free tier includes 2 free projects, which is plenty for our class! Doing this at home saves 25 minutes next week.)*

---

## What Each File Is For & How to Use It

| File | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive `mcp_config.json` Builder**, **"Spot the 3 Bugs" Mini-Quiz**, and a **5-Tab MCP Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text viewer for a quick recap of Stdio vs. Streamable HTTP, Phase 2's 4 pillars, and copy-paste prompts. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow from top to bottom to inspect **Additional Options (...) > MCP Servers**, verify `chrome-devtools`, audit your `http://localhost:8000` site, and finish the worksheet. |
| **`mcp_config.example.json`** | **Reference Example Config** (`"mcpServers"` schema) | Read-only starter example showing `chrome-devtools`, scoped `filesystem-notes` (`./notes`), and `remote-company-docs` (`/mcp`). **Merge carefully — never blindly overwrite an existing config!** |
| **`mcp-worksheet.md`** | **3-Part Architecture & Debugging Worksheet** | Practice matching Stdio vs. Streamable HTTP, spot the 3 bugs in a broken config, and list 2 real-world "USB-C" tools for your work or side business (answer key included at bottom). |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Try the **Interactive `mcp_config.json` Builder** in Section 4 (test toggling servers and entering an `/sse` URL to see the live validator catch it!), then play the **"Spot the 3 Bugs" Mini-Quiz**.

2. **Check Your Active MCP Servers Safely:**
   - In Google Antigravity, open **Additional Options (...) > MCP Servers**.
   - Run `npx --version` in a terminal to see if local Stdio servers can run on your laptop. If `~/.gemini/config/mcp_config.json` already exists, **open it first and merge** only the new entry inside `"mcpServers"` — never overwrite it blindly!

3. **Follow `tutorial-and-exercise.md` & Finish `mcp-worksheet.md`:**
   - Open your **Day 9 Local Business Website** or **Day 10 Habit Tracker** folder and start `python3 -m http.server 8000`.
   - Paste the live Chrome DevTools MCP inspection prompt (ask Antigravity to **report first without editing files**!), approve at least 1 improvement, then stop the server with `Ctrl + C`.
   - Complete all 3 sections of `mcp-worksheet.md`.

4. **Complete Your Mandatory 5-Min Supabase Sign-Up (Before Day 14!):**
   - Visit **[https://supabase.com](https://supabase.com)**, click **Continue with GitHub**, confirm your email, and verify you can reach the Dashboard.
   - Double-check your favorite Phase 2 project (`day-09` or `day-10`) has `GEMINI.md`, `.agents/skills/website-qa-check/SKILL.md`, and `.agents/hooks.json` committed to GitHub.

---

## Quick Troubleshooting & Next-Class Prep

- **Edited `mcp_config.json` but server doesn't appear?** Check that the top-level key is exact camelCase `"mcpServers"` (not `"servers"`) and delete any trailing comma before `}` or `]`.
- **Remote MCP URL won't connect?** Make sure it uses **Streamable HTTP** (usually ending in `/mcp`), **not** legacy HTTP+SSE (`/sse`).
- **`npx: command not found`?** First check **Additional Options (...) > MCP Servers** — the Chrome DevTools plugin may already be enabled! Otherwise, install Node.js LTS at home when you have a quiet 5 minutes (or pair as Pilot & Co-Pilot in class).
- **Duplicate Chrome DevTools entries?** Just keep whichever one connects cleanly inside **Additional Options (...) > MCP Servers**.
- **Day 14 Prep (Phase 3: Real Apps With Memory):** Make sure your **free Supabase account email is confirmed** before next class!
