---
name: website-qa-check
description: >-
  Audits a website or web app for mobile responsiveness, broken links, SEO meta
  tags, form validation, UI states, and potential JavaScript bugs, then produces
  a plain-English report. Activate when the user asks to inspect, review, QA,
  or check a website or web app before sharing or deploying it.
---

# Website QA Check

Run a structured quality-assurance inspection on the current web project and present a plain-English report for a non-engineering builder.

## Steps

1. **Inventory Project Files:**
   - Locate `index.html`, stylesheets, JavaScript files, and assets (`manifest.json`, icons, images) in the workspace.
2. **Check HTML & SEO Basics:**
   - Verify `<meta name="viewport" content="width=device-width, initial-scale=1.0">` is present.
   - Verify `<title>` and `<meta name="description">` are meaningful and contain no placeholder text.
   - Verify every `<img>` has a descriptive `alt` attribute and a valid relative file path.
3. **Check Links & Navigation:**
   - Inspect all `<a href="...">` links and buttons for broken internal anchors (`#missing-id`), empty `href="#"` placeholders, or missing target files.
4. **Check Mobile Responsiveness & Accessibility:**
   - Look for fixed pixel widths (e.g., `width: 800px` without `max-width: 100%`) that would cause horizontal scrolling on a `375px` phone screen.
   - Check that interactive buttons and form inputs have comfortable touch sizing (`>= 44px` height) and clear labels.
5. **Check JavaScript Reliability & Edge Cases:**
   - Verify event listeners match existing HTML element IDs and classes.
   - Check forms and interactive tools for input validation (empty input, negative numbers, invalid formats) and safe text rendering (`textContent` instead of `innerHTML` for user input).
   - Check whether asynchronous data actions handle **Loading**, **Empty**, and **Error** states cleanly.
6. **Report Findings:**
   - Group issues into **Must Fix (Broken/Blocking)**, **Should Fix (UX/Mobile)**, and **Nice to Have**.
   - Offer to fix the **Must Fix** items one by one after the user confirms, and explain how to verify each fix in the browser.
