# Acceptance Criteria Worksheet (`ACCEPTANCE_CRITERIA.md`)

**Project Name:** *(Write your app name here)*  
**Owner:** *(Your name)*  
**Last Updated:** *(Date)*

> Use **Given / When / Then** for your core feature and the **4 UI States**. Keep every check plain English and short enough that anyone on your team can test it in Chrome in 10 seconds—no test framework required!

---

## 1. Core Flow & Edge Case

### Check 1: Core Feature (Happy Path)
- **Given:** *(e.g., a signed-in user enters a title `"Client Proposal"` and amount `$250`)*
- **When:** *(e.g., the user clicks "Save Item")*
- **Then:** *(e.g., the item appears at the top of the list immediately with `$250.00` formatted cleanly)*

### Check 2: Edge Case / Weird Input
- **Given:** *(e.g., the user types blank spaces `"   "`, `-25`, `0`, or pastes `<b>Hello</b>`)*
- **When:** *(e.g., the user clicks "Save" or "Calculate")*
- **Then:** *(e.g., invalid input shows a friendly message instead of `NaN`, and `<b>Hello</b>` displays as plain literal text—never bold!)*

---

## 2. The 4 UI States

### Check 3: Empty State
- **Given:** *(e.g., a brand-new user with 0 saved items, or a search with 0 matches)*
- **When:** *(e.g., the page finishes loading)*
- **Then:** *(e.g., the screen shows `"No items yet — add your first entry above"` plus a clear button, never a blank white box)*

### Check 4: Error State
- **Given:** *(e.g., the user leaves a required field empty or loses Wi-Fi while saving)*
- **When:** *(e.g., the user clicks "Save")*
- **Then:** *(e.g., a visible red plain-English banner explains what went wrong and keeps the user's typed text intact)*

### Check 5: Loading & Success State (Double-Submit Guard)
- **Given:** *(e.g., the user clicks "Save" on a slow connection)*
- **When:** *(e.g., the request is in flight, and then completes)*
- **Then:** *(e.g., the button disables and shows `"Saving..."` so double-clicks cannot create duplicates, then shows a brief `"Saved!"` confirmation)*

---

## 3. Day 17 Manual Browser Verification Check

Open your app in **Google Chrome** (also check `375px` mobile view!) and confirm each rule after your Day 17 edits and `security-audit` fixes:

| Check # | What It Protects | Passed in Chrome? | Notes / Bug Found |
| :--- | :--- | :---: | :--- |
| Check 1 | Core flow (Happy Path) | [ ] | |
| Check 2 | Weird input & XSS (`<b>Hello</b>`) | [ ] | |
| Check 3 | Empty state | [ ] | |
| Check 4 | Error state | [ ] | |
| Check 5 | Loading & Success state | [ ] | |
