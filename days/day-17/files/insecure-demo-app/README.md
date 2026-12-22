# Insecure Demo App (Day 17 Mini-CTF)

This deliberately vulnerable single-page app is used in **Day 17: Bug-Free & Secure Vibe Apps**.

## Rules of Engagement
1. Open `index.html` in Google Chrome (directly or via `python3 -m http.server 8000`).
2. Find and prove all **3 planted security flaws**:
   - **Flag #1:** A hardcoded fake secret key exposed in frontend JavaScript.
   - **Flag #2:** A restricted Admin panel protected only by a browser-side `localStorage` check.
   - **Flag #3:** An Cross-Site Scripting (XSS) vulnerability where user notes render via `innerHTML`.
3. Ask Google Antigravity to fix each flaw, then **re-run your attack** to confirm it is truly blocked.

> **Safety Note:** All keys in this demo use obviously fake placeholders (`DEMO_FAKE_SECRET_KEY_NOT_REAL_12345`) so this classroom exercise never triggers GitHub secret-scanning alerts or exposes real credentials.
