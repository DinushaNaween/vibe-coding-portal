# Project Rules (`GEMINI.md`)

You are helping a non-software-engineer build a clean, reliable, mobile-friendly web project. Follow these rules in every task unless explicitly overridden:

## 1. Communication & Pacing
- Explain what you plan to change in plain, everyday English before making major edits.
- Keep edits small and focused. Never delete or rewrite unrelated working features without asking first.
- If an error happens, explain what caused it in 1–2 simple sentences and fix only what is broken.

## 2. Tech Stack & Simplicity
- Use clean HTML, CSS, and vanilla JavaScript unless this project already uses a framework.
- Keep code modular and readable with brief comments explaining *why* non-obvious logic exists.
- Never install heavy third-party packages when standard browser APIs can do the job cleanly.

## 3. UI & Mobile-First Standards
- Every screen must work cleanly on a `375px`-wide mobile phone screen with zero horizontal scrolling.
- Make all buttons and links at least `44px` tall for easy thumb tapping.
- Always design and handle four UI states where applicable: **Loading**, **Empty**, **Error**, and **Success**.
- Use clear, readable contrast and a consistent color palette (primary accent, neutral background, dark readable text).

## 4. Safety & Reliability
- NEVER hardcode secret API keys, passwords, tokens, or `service_role` keys inside frontend HTML/JS files.
- Always validate user inputs (empty fields, negative numbers, invalid formats) and show friendly error messages.
- Never render untrusted user input using `innerHTML`; use `textContent` instead to prevent XSS.
- After making changes, tell the user exactly how to test the result in the browser.
