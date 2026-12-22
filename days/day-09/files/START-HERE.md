# Day 9 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 9: High-Value Static Business Websites (Phase 1 Finale)**!  
This folder contains everything you need to review the lesson, customize a mobile-friendly local business website, connect a real email-sending contact form (with zero backend server), and publish it live on GitHub Pages.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

---

## What Each File Is For & How to Use It

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Use the top tabs to switch between:<br>• **Hub & Gallery:** Visual overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→` to step, `G` for grid, `S` for notes).<br>• **Student Handbook:** Plain-English guide with one-click **Copy** buttons, a **Live SEO & Open Graph Preview Simulator**, and an interactive **5-Tab Pre-Launch Debugger**.<br>• **Quick Reference Card:** 1–2 page printable desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Written Summary & Prompt Cheatsheet** | Open in Google Antigravity or any text/Markdown viewer for a quick recap of the 4 converting sections, SEO/OG `<head>` snippet, `375px` mobile audit, and the copy-paste customization prompt. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Hands-On Practice Guide** | Follow this from top to bottom to set up your free Web3Forms key, customize your site with Antigravity, audit `375px` mobile view, deploy to GitHub Pages, run a live phone test, and try optional Stretch Goals. |
| **`business-brief-examples.md`** | **4 Ready-to-Build Local Business Briefs** | Pick one of the 4 briefs (**Maple & Mug Roastery**, **BrightPath Math & SAT Tutoring**, **Stride & Strength Coaching**, or **ClearLedger Bookkeeping**) or adapt one to match your own real business—complete with pricing, color palettes, and quotes so you have zero fake placeholder text. |
| **`static-site-starter/index.html`** | **Working Starter Website Template** (*Maple & Mug* baseline) | **Do not edit inside `static-site-starter/` directly.** Copy `index.html` into a brand-new project folder (for example, `day-09-business-site/index.html`) so you always keep a clean backup of the original starter! |

---

## Recommended 4-Step Order to Practice at Home

1. **Review the Lesson (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and skim the **Student Handbook** (or step through the **18 Slides**).
   - Try the **Live SEO & Open Graph Preview Simulator** inside Section 4 of the Handbook to see how `<title>`, `description`, and `og:*` tags control Google Search and WhatsApp/LinkedIn link cards.

2. **Set Up Your Clean Project Folder:**
   - Create a new folder on your computer named `day-09-business-site/`.
   - Copy `static-site-starter/index.html` into `day-09-business-site/index.html`.
   - Pick a business from `business-brief-examples.md` (or write your own in the exact same format) and save it as `day-09-business-site/SPEC.md`.
   - Open `day-09-business-site/` in **Google Antigravity**.

3. **Follow `tutorial-and-exercise.md` in Order:**
   - **Part 1 (Verify Email First):** Go to `https://web3forms.com`, get your free UUID **Access Key**, paste it into `accessKeyInput` in `index.html`, and submit one test message locally to confirm a real email lands in your inbox *before* restyling.
   - **Part 2 (Customize, Audit & Deploy):** Run the **3-Part Prompt** in Antigravity using `SPEC.md`, inspect `375px` mobile view and `F12` Console, push to a **Public** GitHub repository (leave *"Add a README"* unchecked), enable **Settings → Pages** (`main` / `root`), update `<meta property="og:url">` to your live `github.io` URL, push once more, and test your live form from your smartphone!

4. **Print or Debug Anytime:**
   - Need a quick desk reminder? Open `Learning-Hub.html` → **Quick Reference Card** → click **Print / PDF**.
   - Hit a bug? Open `Learning-Hub.html` → **Student Handbook** → **Section 5: Interactive Pre-Launch Debugger** (covers sideways scroll on `375px`, missing emails, blank link previews, cramped mobile buttons, and leftover starter text).

---

## Quick Troubleshooting & Next-Class Prep

- **Mobile Pocket Test Shortcut:** Press `Cmd+Shift+M` (Mac) or `Ctrl+Shift+M` (Windows) in Chrome DevTools and select **iPhone SE (`375px`)** to check for zero horizontal scroll and comfortable `44px+` buttons.
- **Live Site Didn't Update After `git push`?** Wait **30–90 seconds** for GitHub Pages to rebuild, then hard-refresh Chrome (`Cmd+Shift+R` / `Ctrl+Shift+R`).
- **Work Email Blocking Web3Forms?** Use a personal Gmail address for your Web3Forms key, or create a free form endpoint at `https://formspree.io`.
- **Day 10 Prep (Phase 2 Kickoff):** No new accounts needed! Next session introduces **Agent Rules (`GEMINI.md`)** so Google Antigravity remembers rules like `375px` mobile layout and `44px` buttons automatically on every project.
