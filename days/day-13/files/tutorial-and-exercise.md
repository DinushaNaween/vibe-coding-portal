# Day 13 Tutorial & Exercise: Connect & Use an MCP Server

Today you will inspect Antigravity's active MCP servers, configure or verify **Chrome DevTools MCP** using `mcp_config.json`, let Antigravity inspect a live `http://localhost:8000` webpage, and plan your own MCP integrations.

---

## Part 1: Guided Tutorial — Inspect & Configure `mcp_config.json` (15 Minutes)

### Step 1: Check What Is Already Connected in the UI
1. In Google Antigravity, open **Additional Options (...) > MCP Servers**.
2. Look at the list of active servers.
   - If you already see **`chrome-devtools-mcp`** (or `chrome-devtools`) listed and enabled, awesome—you already have Chrome DevTools MCP active via plugin or config!
   - Still read Step 2 so you know exactly how `~/.gemini/config/mcp_config.json` works under the hood.

### Step 2: Inspect (or Add) `~/.gemini/config/mcp_config.json`
1. Check if `~/.gemini/config/mcp_config.json` already exists on your machine:
   - **Important Safety Rule:** If `~/.gemini/config/mcp_config.json` already exists, **do not overwrite it blindly**! Open it first and add only the new entry inside `"mcpServers": { ... }`.
2. Check if you have `npx` available (needed for the local Stdio `chrome-devtools-mcp` server):
   ```bash
   npx --version
   ```
   - **If `npx` prints a version number** and you don't already have `chrome-devtools` enabled, add this block inside `"mcpServers"` in `~/.gemini/config/mcp_config.json` (see [sample-materials/mcp_config.example.json](./sample-materials/mcp_config.example.json)):
     ```json
     "chrome-devtools": {
       "command": "npx",
       "args": ["-y", "chrome-devtools-mcp@latest"]
     }
     ```
   - **If `npx` is not installed** and you don't already have Chrome DevTools enabled in **Additional Options (...) > MCP Servers**: pair with your table neighbor for Part 2A (Pilot & Co-Pilot!) and complete Part 2B on your own laptop.
3. Re-open **Additional Options (...) > MCP Servers** to verify your MCP server shows up cleanly with no JSON syntax errors.

---

## Part 2: In-Class Exercise — Live Browser Inspection + MCP Worksheet (35 Minutes)

### Part 2A: Let Antigravity Inspect Your Live Site via Chrome DevTools MCP (20 min)

1. Open your **Day 9 Local Business Website** or **Day 10 Habit Tracker** folder in Antigravity.
2. Start a local web server in that folder:
   ```bash
   python3 -m http.server 8000
   ```
   *(Remember: starting next week with Supabase and PWAs, we always preview on `http://localhost:8000` instead of double-clicking `file://`!)*
3. In Antigravity chat, run this live inspection prompt:
   ```text
   Using your Chrome DevTools MCP tools:
   1. Open http://localhost:8000
   2. Check the browser Console for any errors or failed asset requests.
   3. Resize the viewport to 375x812 (mobile phone) and check if anything overflows horizontally or feels cramped.
   4. Take a snapshot or screenshot and give me a plain-English report of what you see.
   Do not edit files until I review your report.
   ```
4. **Optional Fun Stress Test:** Ask Antigravity to fix one mobile or UX detail it spotted (or intentionally add a small broken image/button, let MCP catch it in the Console, and then fix it!).
5. Stop your local server when finished (`Ctrl + C` in the terminal running `http.server`).

### Part 2B: Complete the MCP Architecture Worksheet (15 min)

Open [sample-materials/mcp-worksheet.md](./sample-materials/mcp-worksheet.md) and fill in all 3 sections:
1. Classify real tools as **Stdio** vs. **Streamable HTTP**.
2. Spot the 2 bugs in a broken `mcp_config.json` snippet (great practice for debugging!).
3. Pick **2 real-world MCP connections** that would save you time in your job or freelance side-income.

---

## Stretch Goal (If You Finish Early)

Read [sample-materials/mcp_config.example.json](./sample-materials/mcp_config.example.json) and trace how the `"filesystem-notes"` Stdio server works:
- What `"command"` does it run?
- Which folder does `"./notes"` give Antigravity access to?
- Why is scoping it to `./notes` safer than giving access to your entire home folder?

---

## Done Checklist (Before Leaving Class)

- [ ] Inspected active MCP servers in **Additional Options (...) > MCP Servers**.
- [ ] Understand the difference between global (`~/.gemini/config/mcp_config.json`) and plugin (`plugins/<name>/mcp_config.json`) MCP configs.
- [ ] Know the difference between **Stdio** (`command` + `args`) and **Streamable HTTP** (`url: "https://.../mcp"` — no legacy `/sse`).
- [ ] Tested (or paired to test) live `http://localhost:8000` inspection via Chrome DevTools MCP.
- [ ] Completed `mcp-worksheet.md`.

---

## Take-Home Assignment (CRITICAL — 5 Minutes Before Day 14!)

1. **Create Your Free Supabase Account (Required for Next Week!):**
   - Go to **[https://supabase.com](https://supabase.com)** and click **Start your project** / **Sign Up**.
   - Easiest path: click **Continue with GitHub** (using the GitHub account you created on Day 7/8!).
   - Verify your email if prompted and confirm you can reach the Supabase Dashboard.
   - *(You do **not** need to enter a credit card—the free tier includes 2 free projects, which is plenty for our class!)*
2. **Double-check your Phase 2 folder hygiene:** Make sure your favorite project (`day-09` or `day-10`) has your `GEMINI.md`, `.agents/skills/website-qa-check/SKILL.md`, and `.agents/hooks.json` committed to GitHub.
