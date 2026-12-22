# Day 16 Student Notes: Simple Apps for Your Phone (PWAs)

> **Today's Big Idea:** You don't need Swift, Kotlin, or a \$99/year App Store developer account to put your tool on a phone's home screen. A **Progressive Web App (PWA)** turns your existing web app into an installable mobile app using two small files and HTTPS.

---

## 1. Plain-English Concepts

### What Makes a Website a PWA?
| Piece | Everyday Analogy | What It Actually Does |
| :--- | :--- | :--- |
| **`manifest.json`** | The App's **ID Badge & Storefront Sign** | Tells iOS & Android the app name, icon (`icon.svg`), theme color, and `display: "standalone"` (hides the browser URL bar). |
| **`sw.js` (Service Worker)** | The **Offline Front Desk Clerk** | Saves a copy of your app shell (`index.html`, `icon.svg`) so the app opens instantly even on spotty Wi-Fi. |
| **HTTPS (GitHub Pages)** | The **Security Seal** | Phones refuse to install PWAs over plain `http://` or `file://`. GitHub Pages gives you free `https://`. |

### 5 Rules of Thumb-Friendly Mobile UX
1. **44px–48px minimum button height:** Easy to tap with a thumb while walking.
2. **Bottom Navigation Bar:** Put main tabs at the bottom of the screen where thumbs naturally rest.
3. **`16px` input font size:** Prevents iPhone Safari from zooming in awkwardly every time you tap a text box.
4. **Zero horizontal scrolling at `375px`:** Every card, button, and table fits inside a narrow phone screen.
5. **Smart mobile keyboards:** Use `inputmode="decimal"` for prices/amounts so the number pad pops up automatically.

### The Relative-Path Rule for GitHub Pages (`./`)
GitHub Pages hosts projects at `https://yourname.github.io/your-repo/`, **not** at the root `/`.
- Always write **`./index.html`**, **`./manifest.json`**, **`./sw.js`**, and **`./icon.svg`** (with a leading dot-slash `./`) so your PWA works identically on both `localhost:8000` and GitHub Pages!

### Updating Your App Later (`CACHE_NAME`)
Because `sw.js` caches your `index.html`, whenever you edit your app and push to GitHub Pages, bump the version number in `sw.js` (for example, `'pocket-tracker-shell-v1'` &rarr; `'pocket-tracker-shell-v2'`) so phones download the newest version cleanly.

---

## 2. How to Install Your App on Your Phone

- **iPhone / iPad (must open in Safari):**
  1. Open your `https://<username>.github.io/<repo>/` URL in **Safari**.
  2. Tap the **Share** button (square with an arrow pointing up).
  3. Scroll down and tap **Add to Home Screen** &rarr; **Add**.
- **Android (Chrome):**
  1. Open your `https://<username>.github.io/<repo>/` URL in **Chrome**.
  2. Tap the **&#8942;** menu (top right) and tap **Install app** (or **Add to Home screen**).

---

## 3. Copy-Paste Prompts for Google Antigravity

### Prompt 1: Turn My Day 15 Tracker Into an Installable Bottom-Nav PWA
```text
Read index.html in this folder, and look at manifest.json, sw.js, and icon.svg that I added alongside it.
Keep ALL existing Supabase Auth (Sign Up / Log In / Log Out), RLS queries, validation, and XSS-safe textContent rendering working.

Upgrade this app into a mobile-first Progressive Web App (PWA):
1. In <head>, link ./manifest.json, ./icon.svg, apple-mobile-web-app-capable="yes", apple-touch-icon, and theme-color.
2. Register ./sw.js when the page loads, and add an Online / Offline status pill in the top bar.
3. When the user is logged in, organize the screen with a fixed bottom navigation bar (3 tabs: "Add", "List", "Account") with 48px+ tall touch targets and safe-area-inset-bottom padding.
4. Set all inputs to font-size: 16px so iOS Safari does not auto-zoom, use inputmode="decimal" on the amount field, and verify zero horizontal scrolling at 375px wide.
5. Add a "Share Summary" button in the Account tab using navigator.share (with a clipboard copy fallback).

After editing, tell me how to verify Manifest + Service Worker in Chrome DevTools on http://localhost:8000.
```

### Prompt 2: Bump Cache Version After Making Changes
```text
I updated index.html and want installed phones to pick up the new version. Increment CACHE_NAME in sw.js (for example v1 -> v2) and explain in 1 sentence why that works.
```

### Prompt 3: Debug a PWA / Service Worker Error
```text
I checked Chrome DevTools -> Application tab (or Console) and saw this error:
[PASTE ERROR OR MISSING MANIFEST/SW MESSAGE HERE]

Check index.html, manifest.json, and sw.js for path typos or registration mistakes and fix only what is broken.
```

---

## 4. Common Errors & Quick Fixes

| Error / Symptom | What It Means | Quick Fix |
| :--- | :--- | :--- |
| **Service Worker fails on `file://`** | Browsers block Service Workers without HTTP/HTTPS | Run `python3 -m http.server 8000` and open `http://localhost:8000`. |
| **Manifest / Icon 404 on GitHub Pages** | Paths started with `/` instead of `./` | Change `"/icon.svg"` to `"./icon.svg"` and `"start_url": "./"` in `manifest.json`. |
| **Phone still shows old design after `git push`** | GitHub Pages takes ~60s AND `sw.js` cached `v1` | Wait 60–90 seconds, bump `CACHE_NAME` (`v1` &rarr; `v2`) in `sw.js`, and push again. |
| **Can't reach `localhost:8000` from phone** | `localhost` only refers to the laptop itself | Push to **GitHub Pages** and open the `https://<username>.github.io/...` link on your phone. |
| **iPhone doesn't show "Add to Home Screen"** | Opened link in an in-app browser or Chrome | Copy the URL and open it directly in **Safari**, then tap Share &rarr; Add to Home Screen. |
