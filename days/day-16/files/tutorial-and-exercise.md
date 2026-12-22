# Day 16 Tutorial & Exercise: Turn Your App Into an Installable Mobile PWA

**Goal:** Give your web app a mobile-first bottom-nav layout, an app icon, an offline-ready Service Worker, and deploy it over HTTPS via **GitHub Pages** so you can install it onto your own **iPhone or Android home screen**.

---

## Part 1: Guided Follow-Along (15 Minutes)

### Step 1: Choose Your Starting Point
- **Standard Path (Recommended):** Open your working **Day 15 Supabase + Auth** project folder in Google Antigravity. Copy `manifest.json`, `sw.js`, and `icon.svg` from `sample-materials/pwa-starter/` into your project root alongside `index.html`.
- **Lifeboat Path (If Day 15 Isn't Working):** Copy the entire `sample-materials/pwa-starter/` folder into a fresh repository folder and open it in Antigravity!

### Step 2: Wire Up the PWA Files
- **If on the Standard Path:** Paste **Prompt 1** from `student-notes.md` into Antigravity so it links `manifest.json`, registers `./sw.js`, and upgrades your Day 15 tracker to a bottom-nav mobile UI.
- **If on the Lifeboat Path:** `pwa-starter/index.html` already has everything wired up—inspect it in Antigravity so you see how `manifest.json` and `./sw.js` are connected.

### Step 3: Verify in Chrome DevTools (`localhost`)
1. Run `python3 -m http.server 8000` in your project folder and open `http://localhost:8000`.
2. Open Chrome DevTools (`Cmd + Option + J` / `Ctrl + Shift + J`).
3. Click the **Application** tab (click `>>` if you don't see it):
   - Click **Manifest** on the left: confirm *Pocket Tracker* (or your app name), `start_url`, and the `icon.svg` preview appear with zero errors.
   - Click **Service Workers** on the left: confirm `sw.js` shows status **`activated and is running`**.
4. **Offline Test:** Check the **Offline** box inside Service Workers and reload the page (`Cmd + R` / `Ctrl + R`).
   - Your app shell still opens cleanly instead of crashing!
   - **Uncheck Offline** when done testing so Supabase works again.

---

## Part 2: Independent / Paired Exercise (35 Minutes)

### Step 1: Check Mobile Ergonomics at `375px`
1. In Chrome DevTools, click the **Toggle Device Toolbar** icon (`Cmd + Shift + M` / `Ctrl + Shift + M`) and choose **375px** width (or iPhone SE).
2. Check every tab and form:
   - Zero horizontal scrolling left-to-right.
   - Bottom navigation stays anchored cleanly at the bottom.
   - Every button is at least `44px` tall.
   - Amount input pops up a numeric keypad (`inputmode="decimal"`).
3. Ask Antigravity to fix any squished text, overlapping cards, or tiny buttons.

### Step 2: Customize Your App Identity
1. Open `manifest.json` and customize:
   - `"name"`: Your real app title (e.g., `"Freelance Expense Log"` or `"Client Lead Pocket"`).
   - `"short_name"`: 1–2 short words that fit neatly under a phone home-screen icon (e.g., `"Expenses"`).
   - `"theme_color"`: Match your primary brand accent color.
2. *(Optional)* Ask Antigravity to redesign `icon.svg` with your own brand colors or initials!

### Step 3: Deploy Over HTTPS with GitHub Pages
1. Commit and push your updated files:
   ```bash
   git add .
   git commit -m "Day 16: Mobile PWA with manifest and service worker"
   git push
   ```
2. On GitHub.com, open your repo &rarr; **Settings** &rarr; **Pages** and confirm **Deploy from a branch (`main` / `/ (root)`)** is active.
3. Wait **60–90 seconds**, then open your live `https://<your-username>.github.io/<repo-name>/` URL on your laptop to verify it loads cleanly.

### Step 4: Install on Your Real Phone!
Open your live GitHub Pages `https://` URL on your smartphone:
- **On iPhone (Safari):**
  1. Tap the **Share** icon at the bottom of Safari.
  2. Tap **Add to Home Screen** &rarr; **Add**.
  3. Find the new icon on your Home Screen and tap it!
- **On Android (Chrome):**
  1. Tap the **&#8942;** menu in the top-right corner of Chrome.
  2. Tap **Install app** (or **Add to Home screen**).
  3. Open it from your Home Screen or App Drawer!

Test logging in (if using Day 15 Supabase), adding an entry, and tapping **Share Summary** right from your phone!

### Stretch Goal (If You Finish Early)
- Add a **"Snap Receipt / Photo"** preview field (`<input type="file" accept="image/*" capture="environment">`) if your app doesn't have one yet, and test taking a photo on your phone.
- Test turning on **Airplane Mode** for 5 seconds, opening your installed home-screen icon, and verifying the `Offline` badge appears cleanly instead of a blank error page.

---

## Done Checklist (Before Share-Out)
- [ ] `manifest.json`, `sw.js`, and `icon.svg` all use relative `./` paths and load with zero errors in DevTools **Application** tab.
- [ ] Mobile layout at `375px` has zero horizontal scroll and `44px+` tap targets.
- [ ] Offline checkbox test in DevTools still loads the app shell.
- [ ] Pushed to GitHub Pages (`https://...`) and installed onto your iPhone or Android home screen.
- [ ] App opens full-screen (`standalone`) from your phone's home screen icon.

---

## Take-Home Prep for Day 17 (Phase 4 Kickoff!)
Congratulations on completing **Phase 3**—you now build cloud-backed, login-protected, installable mobile apps!
- **Next Week (Day 17 — Bug-Free & Secure Vibe Apps):** We move into **Phase 4: Reliability, Security & Launch**, covering the 4 UI states, plain-English Acceptance Criteria, a 3-flag Mini-CTF, and running the `security-audit` Skill on your own app!
- **Prep (2 min):** Use your installed phone app once or twice this week on cellular data and jot down 1 tiny bug or UX annoyance you notice so we can test and fix it next week!
