# Day 18 Tutorial & Exercise: Deploy, Wire Test Payments & Pre-Launch Check

Today you turn a tested, audited website into a **launch-ready, monetizable product** hosted on Cloudflare Pages or Vercel with Stripe Test Mode checkout and a legal footer.

> **Choose Your Project:** Use your **Day 9 Business Website** (ideal for services/checkouts) OR your **Day 15/16 App** (add a "Pro Plan / Support" checkout button). If you need a fresh starter, ask Antigravity to generate a clean 1-page service site (`index.html` + `styles.css`) in 30 seconds!

---

## Part A: Guided Tutorial — Deploy & Create a Stripe Test Payment Link (15 Minutes)

### Step 1: Deploy to Cloudflare Pages (or Vercel)
1. Confirm your chosen project is pushed to a GitHub repository.
2. **Option A — Cloudflare Pages:**
   - Log in to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
   - Select your repository.
   - Set **Framework preset** to `None`, leave **Build command** blank, and **Build output directory** blank (or `.`).
   - Click **Save and Deploy** → copy your live `https://...pages.dev` URL!
3. **Option B — Vercel:**
   - Log in to [vercel.com](https://vercel.com) → **Add New → Project** → Import your GitHub repo.
   - Leave **Framework Preset** as `Other` and click **Deploy** → copy your live `https://...vercel.app` URL!

### Step 2: Create a Stripe Payment Link (Test Mode)
1. Open [dashboard.stripe.com](https://dashboard.stripe.com) and **confirm the "Test mode" toggle (top-right) is ON**!
2. Go to **Product catalog → + Add product**:
   - Name: e.g., `"Starter Consultation"` or `"Pro Annual Access"`
   - Price: e.g., `$49.00` (One-time)
   - Click **Save product**.
3. Open the product and click **Create payment link**.
4. Under **After payment** → choose **"Don't show confirmation page — Redirect customers to your website"** and enter:
   `https://YOUR-LIVE-SITE-URL/thank-you.html`
5. Click **Create link** and copy your `https://buy.stripe.com/test_...` URL! *(Verify it starts with `test_` before pasting it anywhere!)*

---

## Part B: Paired Exercise — Checkout Flow, Legal Footer & Launch Audit (35 Minutes)

### Step 1: Add Checkout Button & `thank-you.html` (12 min)
1. Use **Prompt A** from `student-notes.md` in Google Antigravity (or grab the copyable HTML from the **Student Handbook's Interactive Checkout & Legal Footer Generator** inside `Learning-Hub.html`), pasting your `https://buy.stripe.com/test_...` link.
2. Inspect `thank-you.html` in Chrome locally to confirm the layout looks clean and the **"Back to Home"** link works.

### Step 2: Add Privacy Policy, Terms & Contact Footer (10 min)
1. Use **Prompt B** from `student-notes.md` so Antigravity generates `privacy.html`, `terms.html`, and updates your footer across pages.
2. Replace any `[PLACEHOLDER]` business name or contact email with realistic demo/business details.

### Step 3: Push & Test Live End-to-End Checkout (8 min)
1. Commit and push your updates:
   ```bash
   git add .
   git commit -m "Day 18: add Stripe test checkout, thank-you page, and legal footer"
   git push
   ```
2. Wait ~30 seconds for Cloudflare Pages / Vercel to finish building, then open your **live HTTPS URL** (bonus: test on your phone too!).
3. Click your **Book Now / Checkout** button.
4. On Stripe's Test Mode page, check out with:
   - Email: any test email (e.g., `test@example.com`)
   - Card: `4242 4242 4242 4242` | Exp: `12/28` | CVC: `424`
5. Confirm Stripe redirects you cleanly back to `https://YOUR-LIVE-SITE-URL/thank-you.html` (no `404` error!).

### Step 4: Complete the Pre-Launch Checklist (5 min)
Open `sample-materials/launch-checklist.md`, check off every item on your live URL, and fix anything marked incomplete.
*(Optional bonus: If you also want uptime monitoring, sign up for a free account on [uptimerobot.com](https://uptimerobot.com) and add a 5-minute HTTP(s) monitor for your live URL.)*

---

## Stretch Goal (Finished Early?)
In Antigravity, run your **Day 17 `security-audit` Skill** one more time on your updated site, and check Chrome DevTools → **Lighthouse** (Mobile) to verify Performance, Accessibility, and Best Practices scores are all green!

---

## Done Checklist (Before You Leave Today)
- [ ] Site deployed live over `https://` on Cloudflare Pages or Vercel.
- [ ] Stripe **Test Mode** Payment Link (`test_`) wired and tested end-to-end with `4242 4242 4242 4242`.
- [ ] `thank-you.html` redirect works with zero 404 errors.
- [ ] Footer includes **Privacy Policy**, **Terms of Service**, and contact info.
- [ ] `launch-checklist.md` reviewed.

---

## 15-Minute Take-Home Prep for Phase 5 Capstone (Day 19 Next Class!)

Next class kicks off **Phase 5: Capstone & Side-Income Launch** (Days 19–21 of our 21-day course)! Spend **15 minutes** drafting a simple 1-page **`CAPSTONE_SPEC.md`** before **Day 19: Capstone Kickoff & Sprint 1**.

Choose your track:
- **Track A — Workplace Productivity Tool:** Something that saves hours at your job (e.g., client intake & tracker, invoice/quote builder, team checklist, inventory log).
- **Track B — Side-Income Site or Micro-App:** Something you could pitch or sell (e.g., local service business site + booking/payment link, niche calculator/directory).

Include these 4 quick sections in your `CAPSTONE_SPEC.md`:
1. **Who** is this for?
2. **What** problem does it solve?
3. **What** is the 1 core workflow (MVP) that must work on Demo Day?
4. **Which** 2–3 tools from the course will you reuse (e.g., `GEMINI.md`, Supabase, PWA, Stripe Test Payment Link)?
