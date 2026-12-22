# Day 7 Student Notes: Structured Prompting & Debugging

Welcome to Phase 1! Last week (Day 6), you built a simple centered calculator in Google Antigravity. Today you learn how to stop "vibe coding" with vague one-liners and start directing AI like a **Product Architect**.

---

## 1. Why Vague Prompts Break Things

Asking an AI *"Make my calculator better and add history"* is like telling a contractor *"Make my kitchen nicer"* without a budget or drawings. The contractor might knock down a wall you liked.

Instead, use two habits that professionals rely on every day:
1. **The 3-Part Prompt Formula**
2. **Plan-First (`SPEC.md`)**

---

## 2. The 3-Part Prompt Formula

Every strong prompt has three clear parts:

| Part | What It Tells Antigravity | Example |
| :--- | :--- | :--- |
| **1. Context** | Which file or feature we are starting from | *"Look at `index.html`, which is our working Day 6 simple calculator."* |
| **2. Exact Task** | The one concrete thing to build right now | *"Add a Bill & Tip Splitter section with subtotal, tip %, and people count inputs."* |
| **3. Constraints** | Rules, boundaries, and what NOT to touch | *"Use plain HTML/CSS/JS only (no build tools), keep it under 375px mobile width with zero horizontal scroll, and show a friendly error if inputs are empty or negative."* |

### Copy-Paste Template: The 3-Part Prompt
```text
Context: Look at `index.html` and `SPEC.md` in this folder.
Task: Implement Step [1] only — [describe the exact feature].
Constraints:
- Use clean HTML, CSS, and vanilla JavaScript only (no frameworks or npm packages).
- Keep all existing working features intact.
- Make sure the layout works on a 375px-wide mobile screen with buttons at least 44px tall.
- After editing, tell me exactly how to test this step in Chrome.
```

---

## 3. Plan-First: Always Write `SPEC.md` Before Coding

A `SPEC.md` file is a 10–15 line plain-English blueprint in your project folder. You write it **before** asking Antigravity to change your code.

### Why `SPEC.md` Saves You Hours
- You build **one small step at a time** (Step 1 → test → Step 2 → test).
- If Antigravity goes off track, you point back to `SPEC.md`.
- You already know how to test whether the feature is truly done.

### Copy-Paste Prompt: Plan Before Coding
```text
Read `SPEC.md` and `index.html`. Do NOT edit any files yet.
Give me a short, numbered plan for how you will build this one step at a time, and list which files you plan to edit. Wait for my approval before writing code.
```

---

## 4. The 3-Step Debugging Loop (Don't Panic, Read the Clue!)

When something breaks, **never** type *"It doesn't work, fix it"* and **never** throw away your folder and start over. Follow these 3 steps:

### Step 1: Open Chrome DevTools Console
- **Mac:** `Cmd + Option + J`
- **Windows:** `Ctrl + Shift + J`
- **Mouse:** Right-click anywhere on the page → click **Inspect** → click the **Console** tab.

> **Tip:** Ignore yellow warnings for now. Look for **red error text**—that is the exact clue telling you what broke and which line failed.

### Step 2: Capture Evidence
- Highlight and copy the **red error message** from the Console.
- If the layout looks squished or broken, take a **screenshot** (`Cmd+Shift+4` on Mac, `Win+Shift+S` on Windows).

### Step 3: Send the 1-Error-at-a-Time Fix Prompt
Paste the red error (and screenshot if visual) directly into Antigravity:

```text
When I [describe the exact click or action, e.g., click Calculate with an empty bill], [describe what happened instead, e.g., nothing updates].
Chrome DevTools Console shows this red error:
[paste exact red error here]

Explain what caused this in 1–2 plain sentences and fix ONLY this issue without changing unrelated code.
```

---

## 5. Checking Mobile View in Chrome (30-Second Habit)

1. Open DevTools (`Cmd+Option+I` on Mac, `Ctrl+Shift+I` on Windows).
2. Click the **phone/tablet icon** in the top-left of DevTools (`Cmd+Shift+M` / `Ctrl+Shift+M`).
3. Choose **iPhone SE (375px)** from the top dropdown.
4. Check: Can you read every label and tap every button without scrolling left or right?

---

## 6. Quick Troubleshooting

| Problem | 10-Second Fix |
| :--- | :--- |
| "Antigravity edited the file, but Chrome looks the same!" | Make sure you saved (`Cmd+S` / `Ctrl+S`), check you opened the right folder's `index.html`, and hard refresh (`Cmd+Shift+R` / `Ctrl+Shift+R`). |
| Display says `NaN`, `Infinity`, or `undefined` | Tell Antigravity: *"Validate empty, zero, and negative inputs before calculating and show a clear inline error message instead of NaN or Infinity."* |
| History disappears when I refresh | Tell Antigravity: *"Save the history array in browser `localStorage` so saved entries remain after refreshing the page."* |
