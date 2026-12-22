# Client (or Team) Handoff Checklist

Use this checklist before collecting the final 50% balance and switching a client's custom domain live (or handing a Track A workplace tool to your team).

---

## 1. Quality & Mobile Verification
- [ ] Opened the **live production `https://` URL** on an actual phone (iOS/Android) and Chrome `375px` view
- [ ] Zero horizontal scrolling, readable contrast, and `44px+` tap targets on all buttons/links
- [ ] Ran **`website-qa-check` Skill**: `<title>`, `<meta name="description">`, Open Graph preview tags, favicon, and image `alt` attributes verified
- [ ] Clicked every internal anchor, external link, phone (`tel:`), and email (`mailto:`) link
- [ ] Tested the **contact form / core workflow** end-to-end and verified email delivery (or database save) arrives cleanly in the client's inbox—not spam!
- [ ] Checked Chrome DevTools Console (`F12`): **0 red errors** and **0 `404` missing assets**

---

## 2. Security & Legal Hygiene
- [ ] Ran **`security-audit` Skill**: 0 CRITICAL and 0 HIGH findings
- [ ] Verified zero secret API keys (`sk_live_`, `service_role`, private keys) exist in frontend files or Git history
- [ ] Verified user inputs render safely with `.textContent` (no raw `innerHTML` XSS risks)
- [ ] *(If Supabase is used)* Confirmed Row-Level Security (`RLS`) is enabled on every private table and `.env` is excluded in `.gitignore`
- [ ] *(If Payments are used)* Switched from Stripe Test Mode to the client's **live Stripe Payment Link** (never handling raw card numbers)
- [ ] Added a basic **Privacy Notice / Terms** footer matching how the contact form or analytics handles visitor data

---

## 3. Account Ownership & Access Transfer (No Hostage Situations!)
- [ ] **Domain Registrar** (Cloudflare, Namecheap, Porkbun, etc.) is registered in the **client's name and email**
- [ ] **Hosting Account** (Cloudflare Pages / GitHub / Vercel) is owned by or shared with the client's email
- [ ] **Form Provider** (Web3Forms / Formspree) delivers directly to the **client's business email**
- [ ] **GitHub Repository** backup zipped or transferred to the client/team organization with a clear `README.md`

---

## 4. Plain-English Owner Guide & Final Sign-Off
- [ ] Included a 1-page **`HANDOFF_GUIDE.md`** (or `README.md`) explaining:
  - Where the site is hosted and how to log in
  - How to update basic text, hours, or prices safely
  - Who to contact (and monthly care plan terms, if selected)
- [ ] Sent **30-minute walkthrough video** (Loom/QuickTime) or held a 15-minute live handoff call
- [ ] Final 50% invoice paid → Custom domain connected → **UptimeRobot** alert turned on
