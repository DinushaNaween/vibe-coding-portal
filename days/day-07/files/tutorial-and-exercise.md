# Day 7 Tutorial & Exercise: Upgrading Your Day 6 Calculator

**Time:** 50 minutes in class (15 min Guided Tutorial + 35 min Exercise) + 10 min Take-Home Prep  
**Starting Point:** Your Day 6 centered calculator (or the Lifeboat starter in `sample-materials/day-06-calculator-starter/index.html`)

---

## Part 1: Guided Tutorial — Plan First & Build Step 1 (15 Minutes)

Follow along with the instructor step by step.

### Step 1: Set Up a Clean Project Folder
1. Create a new folder named `day-07-calculator` on your Desktop or Documents folder.
2. Copy your working Day 6 `index.html` into `day-07-calculator/` (or copy `sample-materials/day-06-calculator-starter/index.html` if you want a clean start).
3. Open the `day-07-calculator` folder in **Google Antigravity**.
4. Open `index.html` in **Google Chrome** so you can test every change live.

### Step 2: Create Your `SPEC.md` Blueprint
Pick **one** real-world calculator upgrade for today:
- **Option A (Recommended):** **Bill & Tip Splitter** (subtotal, tip %, people count, per-person total, saved splits).
- **Option B:** **Freelance Invoice & Tax Calculator** (hours/fixed fee, discount %, tax %, copyable quote, saved quotes).
- **Option C:** **Loan / Car Payment (EMI) Calculator** (loan amount, annual interest %, term in months, monthly payment + total interest, saved scenarios).

Create a file named `SPEC.md` inside `day-07-calculator/`. You can copy Example A or Example B directly from `sample-materials/SPEC.example.md` (or customize it for Option C).

### Step 3: Ask Antigravity for a Plan (No Code Yet!)
Paste this prompt into Antigravity:
```text
Read `SPEC.md` and `index.html`. Do NOT edit any files yet.
Summarize a 3-step build plan in plain English:
- Step 1: Core inputs and live calculation
- Step 2: Input validation (friendly errors) and mobile layout
- Step 3: Calculation history saved in localStorage
List which files you will change and wait for my "Go ahead" before editing.
```

Once the plan matches what you want, reply:
```text
Looks good. Implement Step 1 only. Keep everything in clean HTML, CSS, and vanilla JavaScript with zero frameworks or build tools. Tell me how to test Step 1 in Chrome.
```

Refresh Chrome (`Cmd+Shift+R` / `Ctrl+Shift+R`) and verify Step 1 works before moving to Part 2!

---

## Part 2: In-Class Exercise — Validation, History & Debugging Drill (35 Minutes)

Work with your **Pilot & Co-Pilot** partner to finish Steps 2 and 3, then try to break your own app!

### Task 1: Add Friendly Input Validation (Step 2)
Never trust that a user will type clean numbers. Tell Antigravity:
```text
Now implement Step 2 from `SPEC.md`:
- Validate all number inputs before calculating (reject empty inputs, negative numbers, and 0 people / divide-by-zero).
- Show a clear, friendly inline error message in red/amber text telling the user what to fix.
- Never allow `NaN`, `Infinity`, or `undefined` to appear on screen.
- Ensure the entire app fits cleanly on a 375px-wide mobile screen with buttons at least 44px tall and zero horizontal scrolling.
```

### Task 2: Add Calculation History with `localStorage` (Step 3)
Tell Antigravity:
```text
Now implement Step 3 from `SPEC.md`:
- Add a "Save" button that records the current calculation (inputs, final result, and timestamp) into a Recent History list below the calculator.
- Persist the list in `localStorage` so it stays after refreshing the page.
- Add a "Clear History" button and show a helpful empty message when no items are saved yet.
- Use `textContent` (never `innerHTML`) when rendering any user-typed text into the history list.
```

### Task 3: The "Try to Break It" QA Drill (With Your Partner)
Swap seats or test your own app using these 5 stress tests while **Chrome DevTools Console (`Cmd+Option+J` / `Ctrl+Shift+J`) is open**:
1. **Blank test:** Leave the main amount empty and click Calculate/Save. Does a friendly error appear?
2. **Negative test:** Type `-50` as the bill or loan amount. Does it block `-50` cleanly?
3. **Zero test:** Type `0` for number of people (or `0` months). Does it avoid `Infinity` and `NaN`?
4. **Refresh test:** Save 2 calculations, then press `Cmd+R` / `Ctrl+R`. Are both saved items still there?
5. **Mobile test:** Open Chrome Device Toolbar (`Cmd+Shift+M` / `Ctrl+Shift+M`), set width to `375px` (iPhone SE). Is there any horizontal scrollbar?

If you find any bug or red Console error, copy the red text (and take a screenshot if visual) and use the **1-Error-at-a-Time Prompt** from `student-notes.md` to fix it.

### Stretch Goals (If You Finish Early)
1. **Copy Summary Button:** Add a button that copies a clean summary (e.g., `"Bill: $100 | Tip: 18% | 4 people = $29.50 each"`) to your clipboard so you can paste it into WhatsApp or Slack.
2. **Currency / Preset Selector:** Add a quick toggle for `$` / `€` / `£` (or custom presets) that updates all labels cleanly.

---

## Done Checklist (Before Leaving Class)

- [ ] `SPEC.md` exists in your project folder and matches what your app does.
- [ ] Core calculation works accurately on at least 2 real test numbers.
- [ ] Blank, negative, and zero inputs show friendly messages (never `NaN` or `Infinity`).
- [ ] Saved history stays visible after refreshing Chrome.
- [ ] Zero red errors appear in Chrome DevTools Console (`F12`).
- [ ] App looks clean at `375px` mobile width with zero horizontal scrolling.

---

## Take-Home Assignment (Required Before Day 8!)

### 1. Create Your Free GitHub Account (5 Minutes — Mandatory!)
Next week (Day 8), we will save your app with **Git** and publish it to a **live public URL** using **GitHub Pages**. Complete these steps at home so you are ready on Day 8:

1. Go to [https://github.com](https://github.com) and click **Sign up**.
2. Enter your email, choose a password, and pick a clean professional username (e.g., `maya-patel-dev` or `alexrivera` — this will appear in your live website URLs like `https://username.github.io/...`!).
3. Choose the **Free** plan and **verify your email address** using the confirmation email GitHub sends you.
4. Save your GitHub username and password in your browser or password manager so you don't get locked out in class.
5. **Bonus check (takes 1 minute):** Open your terminal (Terminal on Mac, Git Bash / PowerShell on Windows) and run `git --version`. If Git isn't installed yet, download **GitHub Desktop** ([https://desktop.github.com](https://desktop.github.com)) or ask Antigravity how to install Git for your OS.

### 2. Polish Your Calculator (Optional, 15 Minutes)
Add one extra polish feature from the Stretch Goals (like **Copy Summary**) using the 3-Part Prompt Formula, and bring your finished `day-07-calculator` folder to Day 8!
