# Day 16 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 16: Simple Apps for Your Phone (PWAs) — Phase 3 Finale**!  
This folder gives you everything you need to upgrade your web app with a home-screen icon, thumb-friendly bottom navigation, offline-ready Service Worker, and free **HTTPS via GitHub Pages** so you can install it on your **iPhone or Android phone** — no \$99/year App Store fee required.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (single file, works offline) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive `manifest.json` Builder & Live Phone Preview** and a **5-Tab PWA Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text viewer for the Pop-Up Shop analogy, mobile UX rules, iOS/Android install steps, and copy-paste prompts. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow from top to bottom to wire up your PWA files, check DevTools on `localhost:8000`, tune `375px` ergonomics, deploy to GitHub Pages, and install on your real phone. |
| **`pwa-starter/`** | **Ready-to-Use PWA Starter / Lifeboat Pack** (`index.html`, `manifest.json`, `sw.js`, `icon.svg`) | **Standard Path:** Copy `manifest.json`, `sw.js`, and `icon.svg` into your working Day 15 repo.<br>**Lifeboat Path:** Copy the entire `pwa-starter/` folder into a fresh repo to deploy and install fast! |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or step through the **18 Slides**).
   - Try the **Interactive `manifest.json` Builder** in Section 4 to test presets (`Expense Pocket`, `Client Leads`, `Habit Buddy`, `Custom`), pick your brand colors, preview your phone icon and standalone bar, and copy your ready-to-use `manifest.json`.

2. **Wire Up Your PWA & Test Locally:**
   - Copy `manifest.json`, `sw.js`, and `icon.svg` from `pwa-starter/` into your project root alongside `index.html`.
   - Start a local server (`python3 -m http.server 8000`) and visit `http://localhost:8000`.
   - Open Chrome DevTools → **Application** tab: verify **Manifest**, green **Service Workers** dot (`activated and is running`), and tick **Offline** → reload to test! (**Uncheck Offline** when done!)

3. **Polish Mobile Ergonomics & Push to GitHub Pages:**
   - Check **`375px`** width (`Cmd/Ctrl + Shift + M`): 0px sideways scroll, `44px+` buttons, fixed bottom nav, `16px` input font size, and `inputmode="decimal"` on amount fields.
   - Commit and push: `git add . && git commit -m "Day 16: Mobile PWA" && git push`
   - Wait **60–90 seconds** for your live `https://<username>.github.io/<repo>/` URL.

4. **Install on Your Real Phone!**
   - **iPhone / iPad (must use Safari!):** Open your `https://` URL in Safari → tap **Share** (square + upward arrow) → **Add to Home Screen** → **Add**.
   - **Android (Chrome):** Open your `https://` URL in Chrome → tap **&#8942; Menu** → **Install app** (or **Add to Home screen**).
   - Launch from your Home Screen icon and celebrate opening it full-screen (`standalone`)!

---

## Quick Troubleshooting & Day 17 Prep

- **Service Worker fails on `file://`?** Don't double-click `index.html` — run `python3 -m http.server 8000` and open `http://localhost:8000`.
- **Icon or Manifest 404 on GitHub Pages?** Make sure every path starts with **`./`** (`"./icon.svg"`, `"start_url": "./"`, `register('./sw.js')`), never `/`.
- **Phone still shows old version after `git push`?** Wait 60–90 seconds, bump `CACHE_NAME` (`v1` → `v2`) in `sw.js`, and push again.
- **Can't open `localhost:8000` on phone?** `localhost` only points to your laptop — push to GitHub Pages and open the `https://` link on your phone.
- **Day 17 Prep (Phase 4 Kickoff — Bug-Free & Secure Vibe Apps):** Test your installed phone app once on cellular data (off Wi-Fi) this week and jot down 1 tiny bug or annoyance! Next week we cover the 4 UI States, Acceptance Criteria, a 3-flag ethical-hacking Mini-CTF, and running the `security-audit` Skill.
