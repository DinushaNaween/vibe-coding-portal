# Before vs. After Demo Guide: Prompting Without vs. With `GEMINI.md`

Use this sheet during the **00:30–00:55 Live Demo** to show why a 1-page `GEMINI.md` transforms short prompts into reliable output.

---

## The Exact Same Prompt (Used in Both Folders)

```text
Build a simple Daily Habit Tracker web app in index.html.
Users should be able to add a habit, mark it done for today, see a completion count, and delete a habit.
```

---

## Run 1: Folder WITHOUT `GEMINI.md` (`demo-no-rules/`)

**What commonly goes wrong when no rules are present:**
1. **No explanation first:** Antigravity jumps straight into editing files without telling the non-engineer what it is changing.
2. **Desktop-first sizing:** Fixed widths (e.g., `width: 600px`) or tiny `24px × 24px` delete `×` buttons that are painful to tap on a `375px` phone.
3. **Missing UI states:** Clicking "Add" on an empty box silently does nothing (or adds a blank row), and deleting every habit leaves an awkward blank white box instead of a helpful empty state.
4. **Unsafe DOM rendering:** May build list items with template strings inside `element.innerHTML = ...` (meaning typing `<b>Test</b>` or `<img src=x onerror=alert(1)>` renders as HTML!).
5. **No test checklist:** Stops after writing code without telling the user how to open and verify it.

---

## Run 2: Folder WITH `GEMINI.md` (`demo-with-rules/`)

**What happens automatically when `sample-materials/GEMINI.md` is at the project root:**
1. **Plain-English briefing:** Summarizes the plan simply before/around edits.
2. **Zero-bloat stack:** Clean HTML/CSS/vanilla JS—opens immediately in Chrome with zero `npm install`.
3. **Mobile-first (`375px`) & `44px` buttons:** Inputs, checkboxes, and delete buttons stack cleanly on narrow phone screens with generous tap targets.
4. **All states covered:**
   - **Empty State:** Friendly prompt when zero habits exist.
   - **Error State:** Clear inline validation message when submitting a blank habit.
   - **Success State:** Clear visual feedback + live completion counter.
5. **Safe `textContent` rendering:** Typing `<b>Test</b>` prints literally as `<b>Test</b>`—no accidental HTML injection.
6. **Clear browser test steps:** Ends with concrete steps to open and verify the app in Chrome.

---

## Live Demo Verification Script (2 Minutes)

Run these 4 quick checks on screen in front of the class on both versions:
1. Open Chrome DevTools → toggle **Device Toolbar** → set width to **`375px`**. Check for horizontal scrollbars.
2. Inspect the Delete button height (`>= 44px`?).
3. Click **Add** with an empty input box (does a friendly error message appear?).
4. Type `<b>Test</b>` as a habit name and click **Add** (does it show literal `<b>Test</b>` or bold **Test**?).
