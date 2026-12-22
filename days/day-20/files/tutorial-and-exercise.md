# Day 20 Tutorial & Exercise: Capstone Sprint 2, Peer Bug Bash & Final Audit

Tonight has two halves: first, a **30-minute "Swap & Break" Peer Bug Bash** with a classmate; second, a **50-minute Fix & Security Hardening Sprint** so your live Capstone URL is **Day 21 Demo Day ready**.

---

## Part 1: "Swap & Break" Peer Bug Bash (30 Minutes)

Pair up with a classmate (ideally someone on the opposite track—**Track A** work tool testing **Track B** business site/micro-app!).

1. **Minutes 0–12 (Test Partner's Live URL):**
   - Open your partner's **live HTTPS URL** (`https://...`) on your **phone** AND in **Chrome on your laptop** with DevTools Console (`F12`) open.
   - **Rule:** Test in **complete silence**! Your partner may NOT explain how to use their app.
   - Run through the 6-Point Bug Bash Attack Checklist (`student-notes.md`):
     - `375px` mobile layout & `44px+` tap targets
     - Empty / negative / weird text inputs (`<script>alert(1)</script>`)
     - 4 UI states (Loading, Empty, Error, Success)
     - Every link, button, form, and DevTools Console for red errors or `404`s
2. **Minutes 12–24 (Switch Roles):**
   - Watch silently as your partner tests your live URL. Jot down anywhere they hesitate!
3. **Minutes 24–30 (Write & Swap 3 Bug Reports):**
   - Fill out `sample-materials/peer-bug-report-template.md` (or use the **Interactive Peer Bug Report Builder** inside `Learning-Hub.html` → Student Handbook!) with **at least 3 concrete bug reports or UX friction items** and send them to your partner.

---

## Part 2: Fix Sprint & Automated QA + Security Audit (50 Minutes)

### Step A: Finish Core Feature #3 OR Lock Feature Freeze (15 min)
- If your Core Feature #3 is quick and almost done (e.g., Favicon, Open Graph tags, Privacy/Terms footer, CSV export, or Stripe Test Mode link), finish it cleanly now.
- If your partner found major broken workflows in Features #1 or #2, **move Feature #3 to your V2 Parking Lot** and focus 100% on fixing what you already built!

### Step B: Fix Peer Bugs + Run `website-qa-check` (20 min)
1. Triage your partner's 3 bug reports: fix every **Must Fix (Broken / Blocks user)** issue first.
2. Run the **`website-qa-check`** Skill (from Day 11) in Google Antigravity using the prompt in `student-notes.md`.
3. Review its report and ask Antigravity to fix all **Must Fix** items and key **Should Fix** mobile/SEO items (e.g., missing `<meta name="description">`, missing `alt` text, `375px` overflow, or dead `#` links).
4. Test the fixes locally at `http://localhost:8000` in Chrome—**re-checking existing features** so a fix didn't break something that used to work (regression check!).

### Step C: Run `security-audit` & Harden Before Launch (15 min)
1. Run the **`security-audit`** Skill (from Day 17) in Google Antigravity using the prompt in `student-notes.md`.
2. Fix **100% of CRITICAL and HIGH findings** (and any easy MEDIUM findings):
   - Replace unsafe `innerHTML` on user/DB strings with `document.createElement` + `.textContent`.
   - Confirm `.gitignore` excludes `.env` and secret files, and zero private keys (`sk_live_`, `service_role`) exist in JS/HTML.
   - If using **Supabase** (Days 14–15), verify every private table has **RLS enabled** with `auth.uid() = user_id` policies (check your SQL schema or Supabase dashboard!).
   - If building a **Track B business site**, confirm all external links use `https://` and your footer includes a simple **Privacy & Terms** notice.
3. **Final Commit & Redeploy:**
   ```bash
   git add .
   git commit -m "fix: resolve peer bug bash items, QA checks, and security audit"
   git push
   ```
4. Wait 60 seconds, open your **live HTTPS URL** on your phone, hard-refresh (`Cmd/Ctrl + Shift + R`), and verify your fixes are live! *(If your app is a Day 16 PWA and looks stale, bump the cache name in `sw.js`, push again, and reload.)*

---

## Done Checklist (Before Leaving Class)

- [ ] Swapped live HTTPS URLs and filed **3 structured bug reports** for a partner
- [ ] Fixed all **Must-Fix** peer bugs (and re-tested existing features for regressions)
- [ ] Ran `website-qa-check` Skill and resolved all Must-Fix items
- [ ] Ran `security-audit` Skill with **0 CRITICAL / 0 HIGH** issues remaining
- [ ] Re-pushed to GitHub and verified the updated **live HTTPS URL** works on mobile with **0 Console errors**
- [ ] **Feature Freeze locked**—any extra ideas moved safely to the V2 Parking Lot

---

## Day 20 Take-Home Prep for Day 21 Finale (15 Minutes)

Next (and final!) session is **Day 21: Side-Income Playbook, Demo Day & Graduation** (30-min Playbook + 90-min Live Showcase):

1. **Keep the Feature Freeze!** Do NOT add risky new features between tonight and Day 21.
2. **Post your Live HTTPS URL in class chat** before Day 21 starts (so we can click along on phones!).
3. **Rehearse your 3-minute live Demo Day walkthrough** twice with a timer using the **4-Beat Clock**:
   - **Beat 1 · Hook (`0:00–0:30`):** Who is this app for, and what problem does it solve?
   - **Beat 2 · Live Click-Through (`0:30–2:00`):** Demo 1–2 working features live on your HTTPS URL.
   - **Beat 3 · QA / Security Win (`2:00–2:35`):** Share 1 bug or risk caught during Bug Bash or `security-audit` and how you fixed it.
   - **Beat 4 · Next Step (`2:35–3:00`):** One parked V2 idea or who you'll pitch/use it with next.
4. **Optional (Track B):** Jot down 1 real local business category (e.g., bakery, tutor, clinic, contractor) you'd love to pitch during the Day 21 Side-Income Playbook!
