# Pre-Launch Checklist (`launch-checklist.md`)

Run through this checklist before sharing any live website or web app with coworkers, users, or paying clients.

**Project Name:** *(Write project name)*  
**Live URL:** *(https://...)*  
**Checked By:** *(Your name)*  
**Date:** *(Date)*

---

## 1. Hosting, Domain & HTTPS
- [ ] Site loads cleanly over `https://` with a valid padlock (no "Not Secure" warnings).
- [ ] If using a custom domain, DNS (`A` / `CNAME`) records are verified and both `yourdomain.com` and `www.yourdomain.com` resolve cleanly.
- [ ] Favicon and page `<title>` / Open Graph preview tags look clean when shared in chat.

## 2. Core Functionality & Reliability (Day 17)
- [ ] All navigation links, buttons, and forms work with **zero 404 errors** and **zero red Console errors** (`F12`).
- [ ] Empty, Loading, Error, and Success states behave cleanly.
- [ ] Tested on both desktop Chrome and a real mobile phone screen (no horizontal scrolling, buttons easy to tap).
- [ ] Automated browser tests (`tests.html`, if applicable) pass 100% GREEN.

## 3. Security & Privacy (Day 17)
- [ ] `security-audit` Skill run with **0 CRITICAL** and **0 HIGH** findings remaining.
- [ ] No private keys (`sk_live_`, `service_role`, AI keys, passwords) anywhere in frontend HTML/JS or Git history.
- [ ] `.env` files are listed in `.gitignore`.
- [ ] If using Supabase: Row-Level Security (RLS) is **enabled** on all private tables with `auth.uid() = user_id` policies.
- [ ] User-generated text renders via `.textContent`, never raw `.innerHTML`.
- [ ] Cloud/AI accounts have budget alerts or spending caps enabled.

## 4. Payments & Checkout (Day 18)
- [ ] Payment buttons link to **Stripe Payment Links** (never custom credit card inputs in your HTML).
- [ ] Verified whether Stripe is intentionally in **Test Mode** (`https://buy.stripe.com/test_...` for demos/classroom) or switched to **Live Mode** (for real launch).
- [ ] End-to-end checkout tested, and the **After payment** redirect lands on a working `thank-you.html` page.

## 5. Legal & Post-Launch Monitoring
- [ ] Footer links to a working **Privacy Policy** (`privacy.html`) and **Terms of Service** (`terms.html`).
- [ ] Real contact email or working contact form is visible on the site.
- [ ] Uptime monitoring (e.g., UptimeRobot 5-minute alert) configured for production client sites.
