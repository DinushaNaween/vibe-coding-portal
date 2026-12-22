# Day 18 Student Notes: Custom Domains, Stripe Payments & Launch

Today we put the final polish on **Phase 4**: hosting on modern global platforms, understanding how custom domains work, accepting payments safely without security headaches, and running a professional pre-launch check.

---

## 1. Custom Domains & DNS (In Plain English)

Every website lives on a server with an ugly numeric address like `104.21.45.12` (an **IP address**). Because nobody wants to type numbers, the internet uses **DNS (Domain Name System)**—basically a giant contacts app matching names (`mybusiness.com`) to servers.

Two DNS records you will see 95% of the time:
- **`A` Record:** Maps a root domain (`mybusiness.com`) to a server's numeric IP address.
- **`CNAME` Record:** Maps a subdomain (`www.mybusiness.com` or `app.mybusiness.com`) to another web address (like `my-project.pages.dev` or `cname.vercel-dns.com`).

### Why Cloudflare Pages or Vercel?
Both give you **free**:
- **HTTPS Padlock (SSL):** Automatic encryption so browsers never show a "Not Secure" warning.
- **Auto-Deploys:** Every time you `git push` to GitHub, your live site updates in ~30 seconds.
- **Easy Custom Domains:** When a client buys a domain on Cloudflare, Namecheap, or Porkbun, connecting it takes 2–3 clicks inside the hosting dashboard.

> **Plain HTML/CSS/JS Deploy Settings:** Whenever Cloudflare Pages or Vercel asks for a **Framework Preset**, choose **None / Other**, leave **Build Command** blank, and set **Output Directory** to `.` (or `/` root).

---

## 2. Stripe Payment Links (Test Mode): Safe Checkout

**Never collect credit card numbers directly in your own HTML form.** Handling card data yourself triggers strict banking compliance rules—and remember **Day 17 ("Never Trust the Browser")**: never trust prices stored in browser JavaScript!

**Stripe Payment Links** let Stripe handle everything securely on their servers:
1. Make sure **Test mode** (orange toggle in the top-right of Stripe Dashboard) is **ON**.
2. Create a Product with a fixed price (e.g., `$49` Consultation or `$19/mo` Plan).
3. Generate a **Payment Link** (`https://buy.stripe.com/test_...` — always double-check for `test_` during class!).
4. Link your website's **"Buy Now / Book Now"** button to that URL!

### Official Stripe Test Card (No Real Money!)
When testing your Payment Link in **Test mode**, use:
- **Card Number:** `4242 4242 4242 4242`
- **Expiration:** Any future date (e.g., `12/28`)
- **CVC:** Any 3 digits (e.g., `424`)
- **ZIP / Postal Code:** Any valid 5 digits (e.g., `10001`)

---

## 3. Uptime Monitoring & Legal Basics

Before sharing any site or client project with the world:
- **Uptime Alerts (Optional Free Tool):** Services like **UptimeRobot** check your site every 5 minutes and email you if it ever goes offline, so you find out before your client does.
- **Legal Footer:** Always include:
  1. **Privacy Policy:** Plain-English explanation of what info you collect (contact form, login email, Stripe checkout) and how users can request deletion.
  2. **Terms of Service:** Clear scope, refund/cancellation policy, and basic disclaimer.
  3. **Real Contact Info:** Email address or contact link.

---

## 4. Copy-Paste Antigravity Prompts for Today

### Prompt A: Add Stripe Test Checkout Button + Thank-You Page
```text
Update this website to add a Stripe Payment Link checkout flow (Test Mode):
1. Add a prominent, accessible "Book Now / Checkout" button styled to match my existing design and linking to: [PASTE YOUR https://buy.stripe.com/test_... LINK HERE]
2. Include a clear small note near the button: "Demo Checkout (Stripe Test Mode — use card 4242 4242 4242 4242)".
3. Create a clean thank-you.html page that matches the site's styling, confirms the test order/booking, and has a "Back to Home" button.
```

### Prompt B: Add Privacy Policy & Terms of Service Pages + Footer
```text
Add a clean, mobile-friendly site footer with links to privacy.html and terms.html, plus a contact email placeholder ([you@yourdomain.com]) and copyright notice.
1. Create privacy.html with a plain-English Privacy Policy tailored to a static website using [contact forms / Supabase auth / Stripe checkout—edit as needed].
2. Create terms.html with simple, plain-English Terms of Service.
Make sure both pages match my existing CSS theme and include a link back to index.html.
```

---

## 5. 15-Minute Take-Home Before Day 19 (Capstone Kickoff!)

Next class begins **Phase 5: Capstone & Side-Income Launch** (Days 19–21 of our 21-day course)! Draft a short 1-page **`CAPSTONE_SPEC.md`** containing:
1. **Track:** Workplace Productivity Tool *or* Side-Income Site / Micro-App.
2. **Who & Problem:** Who is it for, and what real friction does it remove?
3. **1 Must-Have Workflow (MVP):** What must work smoothly on Demo Day?
4. **Course Tools Reused:** Which 2–3 tools you'll use (e.g., `GEMINI.md`, Supabase, PWA, Stripe Test Link).
