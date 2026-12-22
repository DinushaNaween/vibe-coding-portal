# `SPEC.example.md` — Plain-English App Blueprints

Use a `SPEC.md` file **before** asking Google Antigravity to write code. Writing 10–15 lines of clear English prevents 80% of "AI broke my working page" headaches.

Below are three complete, ready-to-use examples. Pick the one closest to what you want to build today (or copy the structure for your own idea).

---

## Example A: Team Lunch Bill & Tip Splitter

### 1. App Goal
Upgrade our Day 6 calculator into a **Bill & Tip Splitter** so friends or coworkers can quickly divide a restaurant bill, add a tip, and keep a log of recent splits.

### 2. Target User & Screen
- Someone standing at a restaurant table on a **375px-wide phone** (no horizontal scrolling).
- All buttons and inputs must be at least **44px tall** for easy thumb tapping.

### 3. Tech Stack & Rules
- Plain `index.html`, `style.css`, and `app.js` (or single-file HTML/CSS/JS) with **zero build tools**.
- Do not remove the working layout spacing or break existing input elements without telling me first.

### 4. Core Features (Build in This Order)
1. **Bill Inputs:**
   - Bill subtotal (`$`, positive numbers only).
   - Tip percentage quick-tap buttons (`10%`, `15%`, `18%`, `20%`) plus a custom tip `%` input.
   - Number of people splitting the bill (whole numbers, minimum `1`).
2. **Live Output Card:**
   - Shows **Tip Amount**, **Total Bill**, and **Amount Per Person** formatted to 2 decimal places (`$24.50`).
3. **Input Validation (Friendly Errors):**
   - If subtotal is empty, `0`, or negative, show a clear inline message: *"Please enter a bill amount greater than $0."*
   - If number of people is less than `1` or not a whole number, show: *"Number of people must be at least 1."*
   - Never display `NaN`, `Infinity`, or `undefined`.
4. **Calculation History:**
   - A **"Save Split"** button adds the current split (Bill, Tip %, People, Per-Person amount, and time) to a **Recent Splits** list below the card.
   - Include a **"Clear History"** button and save history in `localStorage` so it survives a page refresh.

### 5. Done Checklist (How I Will Test It)
- [ ] Entering `$100` bill, `15%` tip, `4` people shows `$15.00` tip, `$115.00` total, `$28.75` per person.
- [ ] Entering `-5` or leaving bill blank shows a friendly red/amber error message instead of `NaN`.
- [ ] Clicking **Save Split** adds a row to Recent Splits, and refreshing the page keeps it there.
- [ ] Resizing Chrome to `375px` wide shows zero horizontal scrollbars and zero overlapping text.

---

## Example B: Freelance Invoice & Tax Calculator

### 1. App Goal
Upgrade our Day 6 calculator into a **Freelance Project Quote & Invoice Calculator** so a consultant or solo freelancer can calculate project fees, discounts, and tax, and save recent quotes.

### 2. Target User & Screen
- A working professional preparing a quick quote on a laptop or mobile phone (`375px` minimum width, no horizontal scrolling).

### 3. Tech Stack & Rules
- Clean HTML, CSS, and vanilla JavaScript with **zero frameworks or build steps**.
- Use `textContent` (never `innerHTML`) when rendering user-typed client or project names.

### 4. Core Features (Build in This Order)
1. **Quote Inputs:**
   - Client or Project Name (optional text label, e.g., *"Oak Street Bakery Menu"*).
   - Billing mode toggle: **Hourly** (`Hours × Hourly Rate`) or **Fixed Project Fee**.
   - Optional Discount `%` (`0%` to `100%`, default `0%`).
   - Tax Rate `%` (default `8.5%`, editable from `0%` to `50%`).
2. **Invoice Summary Card:**
   - Displays **Subtotal**, **Discount Amount**, **Tax Amount**, and **Final Invoice Total** rounded to 2 decimal places.
   - Includes a **"Copy Summary"** button that copies a clean plain-text breakdown to the clipboard and briefly changes button text to *"Copied!"*.
3. **Input Validation (Friendly Errors):**
   - Reject negative hours, negative rates, discounts over `100%`, or tax rates outside `0–50%`.
   - Show a clear inline message explaining what to fix instead of `NaN`.
4. **Saved Quotes History:**
   - **"Save Quote"** stores the quote summary in a **Recent Quotes** list backed by `localStorage`.
   - Include a **"Clear Quotes"** button and an empty-state message (*"No saved quotes yet."*).

### 5. Done Checklist (How I Will Test It)
- [ ] `10` hours at `$80/hr`, `10%` discount, `10%` tax shows `$800.00` subtotal, `-$80.00` discount, `$72.00` tax, `$792.00` total.
- [ ] Clicking **Copy Summary** copies readable invoice text that pastes cleanly into an email.
- [ ] Entering `-10` hours shows a clear validation message and does not calculate a negative invoice.
- [ ] No red errors appear in Chrome DevTools Console (`Cmd+Option+J` / `Ctrl+Shift+J`).

---

## Example C: Standard Calculator with Calculation History

### 1. App Goal
Add a **Recent Calculations** history section to our Day 6 **Calculator** tab so users can see their past expressions and results, click any past result to reuse it, and keep their calculation log across page refreshes.

### 2. Target User & Screen
- Anyone doing quick everyday math on a **375px-wide phone** or desktop browser (no horizontal scrolling).
- All interactive buttons and tappable history items must be easy to tap (**44px** minimum height).

### 3. Tech Stack & Rules
- Single-file HTML, CSS, and vanilla JavaScript (`index.html`) with **zero frameworks or build steps**.
- Reuse the existing `.history-card` layout and `textContent` (never `innerHTML`) when rendering expressions and results.
- Do not break the existing Calculator keypad, keyboard shortcuts, or the Invoice and Splitter tabs.

### 4. Core Features (Build in This Order)
1. **Automatic Calculation Logging:**
   - Whenever a valid calculation is evaluated (`=` button or `Enter` key), save the expression (e.g., `12 + 8`), the result (`20`), and the time.
   - Ignore error states (such as `"Cannot divide by 0"`) and incomplete expressions so invalid entries are never logged.
2. **Recent Calculations Card:**
   - Show a **Recent Calculations** card below the calculator when the **Calculator** tab is active (and hide it when switching to Invoice or Splitter).
   - Display newest calculations first, with an empty-state message (*"No recent calculations yet."*) when empty.
3. **Reuse & Clear History:**
   - Clicking a saved calculation item loads its result back into the calculator display so the user can continue calculating with it.
   - Include a **"Clear History"** button (disabled when empty) and persist entries in `localStorage` so they survive a page refresh.

### 5. Done Checklist (How I Will Test It)
- [ ] Computing `12 + 8 =` displays `20` and adds `12 + 8` / `20` to **Recent Calculations**.
- [ ] Computing `5 ÷ 0 =` shows `"Cannot divide by 0"` without adding an invalid entry to history.
- [ ] Refreshing the page preserves the **Recent Calculations** list from `localStorage`.
- [ ] Clicking a history item loads its result into the calculator, and clicking **Clear History** empties the list and shows *"No recent calculations yet."*
- [ ] Switching to Invoice or Splitter hides the Calculator history card, and resizing to `375px` wide shows zero horizontal scrollbars.
