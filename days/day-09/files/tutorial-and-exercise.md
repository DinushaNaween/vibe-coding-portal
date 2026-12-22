# Day 9 Tutorial & Exercise: Build & Launch a Local Business Website

**Time:** 50 minutes in class (15 min Guided Tutorial + 35 min Exercise)  
**Materials:** `sample-materials/business-brief-examples.md` and `sample-materials/static-site-starter/index.html`

---

## Part 1: Guided Tutorial — Wire a Real Contact Form in 15 Minutes

Follow along with the instructor so everyone gets a working email-sending form first.

### Step 1: Create Your Project Folder
1. Create a new folder named `day-09-business-site`.
2. Copy `sample-materials/static-site-starter/index.html` into `day-09-business-site/index.html`.
3. Open `day-09-business-site` in **Google Antigravity**, and open `index.html` in **Google Chrome**.

### Step 2: Get Your Free Web3Forms Access Key (2 Minutes)
1. Open [https://web3forms.com](https://web3forms.com) in Chrome.
2. Click **Create your Access Key** (no password or credit card needed).
3. Enter your email address and submit.
4. Check your email inbox for the message from Web3Forms and copy the **Access Key** (it looks like a UUID, e.g., `a1b2c3d4-...`).

*(Alternative if your work email blocks automated keys: sign up free at [https://formspree.io](https://formspree.io), create a form, and ask Antigravity to point `<form action="...">` at your Formspree endpoint.)*

### Step 3: Paste Your Access Key & Test Locally
1. In `index.html`, find this line:
   ```html
   <input type="hidden" name="access_key" id="accessKeyInput" value="YOUR_WEB3FORMS_ACCESS_KEY" />
   ```
2. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your real key and save (`Cmd+S` / `Ctrl+S`).
3. Hard refresh Chrome (`Cmd+Shift+R` / `Ctrl+Shift+R`), fill out the contact form on your page, and click **Send Inquiry**.
4. Confirm you see the green **"Thanks! Your inquiry has been sent"** message on screen **AND** check your email inbox to see the real submission arrive!

---

## Part 2: In-Class Exercise — Customize, Audit & Go Live (35 Minutes)

### Task 1: Pick Your Business Brief & Write `SPEC.md`
1. Pick one of the 4 briefs in `sample-materials/business-brief-examples.md` (Cafe, Tutor, Fitness Coach, or Bookkeeper)—or write your own real business brief in the exact same format.
2. Save it as `SPEC.md` inside `day-09-business-site/`.

### Task 2: Customize Your Website with Antigravity
Send a structured 3-Part Prompt to Antigravity:
```text
Context: Look at `index.html` and `SPEC.md` in this folder.
Task: Customize the entire website for the business in `SPEC.md`:
1. Update the color theme (`:root` CSS variables) to match the brief's visual vibe.
2. Replace all headings, hero copy, hours/highlights, 3 service cards + prices, 2 testimonials, and footer details.
3. Update `<title>`, `<meta name="description">`, and Open Graph (`og:title`, `og:description`) tags to match the business.
Constraints:
- Keep my real `access_key` value in the Web3Forms form intact!
- Do NOT leave any Maple & Mug text, TODOs, or Lorem ipsum behind.
- Keep all buttons at least 44px tall and ensure zero horizontal scrolling on a 375px phone screen.
```

### Task 3: Mobile & DevTools Inspection
1. Open Chrome DevTools (`Cmd+Option+J` / `Ctrl+Shift+J`) and check the **Console** tab for zero red errors.
2. Toggle the **Mobile Device Toolbar** (`Cmd+Shift+M` / `Ctrl+Shift+M`) and choose **iPhone SE (`375px`)**.
3. Scroll from top to bottom: check that cards stack cleanly, nav links don't overflow off the right edge, and the contact form fields are easy to read and tap.

### Task 4: Commit & Deploy Live to GitHub Pages
1. Save your checkpoint in Git and push to a new public GitHub repository (e.g., `brightpath-tutoring`):
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Launch Day 9 static business website"
   ```
2. Create an empty public repo on `github.com` (no README!), connect `origin`, and `git push -u origin main`.
3. Enable **Settings → Pages → Branch: `main` / `(root)` → Save**.
4. Wait ~60 seconds, open your live `https://<username>.github.io/<repo>/` URL, and update `<meta property="og:url" content="...">` in `index.html` to match your exact live URL, then commit & push!

### Task 5: Live Partner Form Test
1. Share your live `github.io` URL with a partner.
2. Open your partner's live site on your phone, read it like a real customer, and submit a quick test message through **their** contact form.
3. Verify your partner receives your message in their real email inbox!

### Stretch Goals (If You Finish Early)
1. **Add a 3-Question FAQ Accordion:** Ask Antigravity to add a native HTML `<details>` / `<summary>` FAQ section above the contact form (zero extra JavaScript needed!).
2. **Add a Click-to-Call or Map Link:** Add a clean `"Call Us"` (`tel:...`) or `"Directions"` link in the footer or hero card.

---

## Done Checklist (Before Leaving Class)

- [ ] Website has 100% real business copy, pricing, and testimonials (zero placeholder text).
- [ ] `<title>`, `<meta name="description">`, and Open Graph (`og:*`) tags match the business and live URL.
- [ ] Mobile view (`375px`) has zero horizontal scrolling and all buttons are comfortable to tap.
- [ ] Live GitHub Pages URL is deployed and loads cleanly on your phone.
- [ ] At least one real contact form submission reached your email inbox from the live URL.

---

## Take-Home Prep for Day 10

Congratulations on completing **Phase 1**! You now have a live calculator tool and a live lead-generating business website on the real internet.

- **No new accounts needed for Day 10!**
- Optional (10 min): Polish your Day 9 business site with a custom emoji favicon or FAQ section, commit, and push so it stays live for your portfolio.
- Next week starts **Phase 2: Mastering Google Antigravity**, beginning with **Agent Rules (`GEMINI.md`)**!
