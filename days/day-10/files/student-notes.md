# Day 10 Student Notes: Agent Rules (`GEMINI.md` / `AGENTS.md`)

**Today's Goal:** Stop repeating the same instructions in every prompt. Give Google Antigravity a permanent, always-on "Project Handbook" so every page it builds is mobile-friendly, consistent, and safe by default.

---

## 1. The Big Idea: Sticky Notes vs. The Employee Handbook

Imagine hiring a smart assistant.
- **Without Rules:** Every single morning you write a sticky note: *"Use our navy blue color, make buttons easy to tap on phones, explain changes in plain English, and never expose passwords."* The moment you forget to write one line on a busy Tuesday, the assistant guesses.
- **With Rules (`GEMINI.md`):** You put a **1-page Onboarding Handbook** on their desk on Day 1. Every time they do work in that folder, they read the handbook first—automatically.

In Google Antigravity, **Rules** are your project's permanent house rules.

---

## 2. How Antigravity Rules Work

### Where to Put Rules
1. **Project Root (`GEMINI.md` or `AGENTS.md`):**
   - Put a file named `GEMINI.md` (all caps) or `AGENTS.md` right inside your project's main folder.
   - **Folder Scope:** A rule file applies to the folder it sits in **and every subfolder inside it**. (It does *not* apply to parent folders above it.)
2. **Organized Multi-File Rules (`.agents/rules/*.md`):**
   - If your project grows, you can also place Markdown files inside a `.agents/rules/` folder (for example, `.agents/rules/brand-style.md` or `.agents/rules/safety.md`).
3. **Global Rules (`~/.gemini/config/`):**
   - Rules saved in your personal `~/.gemini/config/` folder apply across *all* your projects on that computer. For class, we start with project-level `GEMINI.md` so each project stays self-contained and travels with GitHub.

### Important Rules About Writing Rules
- **Plain Markdown Only (No Frontmatter):** Standalone `GEMINI.md` and `AGENTS.md` files do **not** use a `---` YAML header at the top. Just start with a normal `# Heading` and bullet points.
- **Always Active:** Antigravity automatically loads `GEMINI.md` / `AGENTS.md` for your current directory (walking up to your Git repository root) and deduplicates them so nothing is loaded twice.
- **Keep It Short (24 KB Limit):** Each rule file has a **24 KB (24,000 bytes)** limit—and all active rules share a 20,000-token budget. Aim for **15 to 30 short, clear bullet points**, not a 20-page novel!

---

## 3. Rules vs. Prompts: Who Does What?

| Put It in a **Prompt** (One-Off Task) | Put It in **`GEMINI.md`** (Always-On Standard) |
| :--- | :--- |
| "Add a 'Reset All' button to the Habit Tracker." | "Make every button at least `44px` tall for mobile thumbs." |
| "Change the headline to 'Morning Routine'." | "Use our brand colors: `#0F766E` primary, `#F8FAFC` background." |
| "Add a filter for completed tasks." | "Never use `innerHTML` with user text; use `textContent` instead." |
| "Fix the alignment bug on the form." | "Explain changes in plain English before editing files." |

---

## 4. What Belongs in a Strong Non-Engineer `GEMINI.md`

A great starter `GEMINI.md` covers four areas:
1. **Communication:** Plain English explanations, small edits, never delete working features without asking, and tell me how to test in the browser.
2. **Tech Stack:** Stick to clean HTML, CSS, and vanilla JS (no complicated build tools unless requested).
3. **Mobile-First UI:** Clean layout at `375px` phone width with zero horizontal scrolling, `44px+` tap targets, and all 4 UI states (**Loading**, **Empty**, **Error**, **Success**).
4. **Safety & Reliability:** Never put secret keys or passwords in frontend code, always validate inputs, and use `textContent` instead of `innerHTML` for user input.

> You have a ready-to-use starter file in [sample-materials/GEMINI.md](./sample-materials/GEMINI.md)!

---

## 5. Copy-Paste Prompts for Today

### Check That Antigravity Sees Your Rules
```text
Read my active GEMINI.md rules and summarize them in 4 short bullet points. Do not edit any files yet.
```

### Build the Daily Habit Tracker (Using Your Rules)
```text
Build a simple Daily Habit Tracker web app in index.html (with clean CSS and JS).
Users should be able to add a habit, mark it done for today, see a completion count, and remove a habit.
```
*(Notice how short this prompt is! Your `GEMINI.md` handles all the mobile, validation, tone, and safety requirements automatically.)*

### Test Edge Cases After Building
```text
Check our Habit Tracker against every rule in GEMINI.md. List any rule we missed—especially 375px mobile width, 44px button height, empty-state message, and safe text rendering—and fix them.
```

---

## 6. Common Gotchas (Quick Fixes)

- **Antigravity ignored my rules:** Check that the file is named `GEMINI.md` (not `gemini.md.txt`) and sits in the **root folder** you opened—not tucked inside a subfolder.
- **Rules are too vague:** *"Make it look good"* doesn't guide the AI. *"Use `#1E40AF` for primary buttons, `16px` body text, and zero horizontal scrolling at `375px`"* works every time.
- **Accidental frontmatter:** Don't put `---` blocks at the top of `GEMINI.md` (that's for Skills next week!).
