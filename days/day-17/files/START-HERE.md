# Day 17 Study Pack — Master User Guide (`START-HERE.md`)

Welcome to **Day 17: Bug-Free & Secure Vibe Apps** (Phase 4 of our 21-day course)!  
This folder has everything you need to test the **4 UI States**, practice ethical hacking in our **3-Flag Mini-CTF**, and run the automated **`security-audit` Antigravity Skill** on your own Day 15/16 app.

> **Important First Step (If Downloading From Google Drive or LMS):**  
> Online file previews show raw HTML code instead of the interactive page. Please **download `Learning-Hub.html` (or the whole folder) to your computer first**, then **double-click `Learning-Hub.html`** to open it in **Google Chrome**. It works 100% offline!

> [!IMPORTANT]
> **REQUIRED TAKE-HOME PREP FOR DAY 18 (5–10 Minutes Before Next Class!)**  
> Next class is **Day 18: Custom Domains, Payments & Launch**! Create these **2 free accounts** at home so we skip email verifications in class and launch live right away:
> 1. **Free Cloudflare Account** ([dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) — no credit card required) **OR Free Vercel Account** ([vercel.com/signup](https://vercel.com/signup) — sign in with your GitHub account).
> 2. **Free Stripe Account — Test Mode ONLY!** ([dashboard.stripe.com/register](https://dashboard.stripe.com/register)) — verify your email and toggle **"Test mode" ON** (top-right switch). *Do NOT fill out bank account, tax ID, or business activation forms!*

---

## What Each File Is For & How to Use It

| File / Folder | Purpose | How to Use It |
| :--- | :--- | :--- |
| **`Learning-Hub.html`** | **All-in-One Interactive Study Kit** (works offline in one file) | Double-click to open in Chrome. Switch tabs at the top:<br>• **Hub & Gallery:** Overview + click any of the 7 diagrams to zoom or download.<br>• **Presentation (18 Slides):** Full class slide deck (`←`/`→`, `G` grid, `S` notes).<br>• **Student Handbook:** Plain-English guide with an **Interactive Mini-CTF & Risk Inspector** and a **5-Tab Security Debugger**.<br>• **Quick Reference Card:** Printable 1–2 page desk cheatsheet (`Print / PDF`). |
| **`student-notes.md`** | **Concise Summary & Copy-Paste Prompts** | Open in Antigravity or any text viewer for quick analogies, RLS SQL examples, and Prompts A–D. |
| **`tutorial-and-exercise.md`** | **Step-by-Step Mini-CTF & Audit Guide** | Follow Part 1 (15-min Mini-CTF) and Part 2 (35-min hardening your own Day 15/16 app). |
| **`acceptance-criteria-template.md`** | **Plain-English Checklist Worksheet** | Copy into your project root as `ACCEPTANCE_CRITERIA.md` and check all 4 UI States + weird input (`<b>Hello</b>`) in Chrome. |
| **`insecure-demo-app/`** | **Day 17 Mini-CTF Practice App** | Open `index.html` in Chrome (using a working copy!) to safely exploit & fix 3 planted security flaws (`DEMO_FAKE_...` placeholders only). |
| **`security-audit/`** | **Reusable Antigravity Skill** | Copy the entire folder into **`.agents/skills/security-audit/`** inside your project root so Antigravity can audit your code automatically! |

---

## Recommended 4-Step Order to Practice

1. **Review the Visual Guide (`Learning-Hub.html`):**
   - Double-click `Learning-Hub.html` in Chrome and explore the **Student Handbook** (or flip through the **18 Slides**).
   - Try the **Interactive Mini-CTF & Risk Inspector** in Section 4 to simulate all 3 attacks safely and generate a custom Antigravity fix prompt!
2. **Play the 15-Minute Mini-CTF (`insecure-demo-app/`):**
   - Make a working copy, find Flag #1 (View Source key), Flag #2 (`localStorage.setItem("isAdmin", "true")`), and Flag #3 (`<img src=x onerror="...">` XSS), patch them with Antigravity, and **re-test each attack**!
3. **Harden Your Own Day 15/16 App (`tutorial-and-exercise.md` Part 2):**
   - Copy `acceptance-criteria-template.md` → `ACCEPTANCE_CRITERIA.md` and check all 4 UI States in Chrome.
   - Copy `security-audit/` → `.agents/skills/security-audit/` and run **Prompt B** (plus **Prompt D** for Supabase Dashboard RLS policies!).
   - Patch all **CRITICAL** & **HIGH** findings, re-audit to 0 Critical/High, re-check your 5 rules in Chrome, and commit to Git!
4. **Do Your 5-Minute Day 18 Sign-Ups:**
   - Set up your free **Cloudflare (or Vercel)** login and **Stripe Test Mode** login above before next class!

---

## Quick Troubleshooting

- **`security-audit` Skill isn't recognized?** Check the exact path: `.agents/skills/security-audit/SKILL.md` (don't forget the `skills/` folder!) and confirm line 1 starts with `---`.
- **Supabase returns `[]` or `403` after turning RLS ON?** *Never turn RLS back off!* Add the 4 standard `auth.uid() = user_id` policies using Prompt D.
- **Note turns `<b>Hello</b>` bold or triggers an alert?** Switch `.innerHTML` to `.textContent` using `document.createElement`.
