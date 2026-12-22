# Day 9 Student Notes: High-Value Static Business Websites

Today you combine everything from Phase 1—structured prompting, debugging, and GitHub Pages—to launch a real, mobile-friendly local business website that captures customer inquiries straight to your email inbox.

---

## 1. Anatomy of a High-Converting 1-Page Business Site

Local businesses don't need 15 complicated pages. They need **4 clear sections** in the right order:

| Section | What the Visitor Thinks | What Goes Here |
| :--- | :--- | :--- |
| **1. Hero** | *"Am I in the right place, and what do you do?"* | Clear headline, 1-sentence value promise, and 1 obvious CTA button (*Book Assessment*, *Get a Quote*). |
| **2. Services & Pricing** | *"What exactly can I buy from you?"* | 3 clean cards with plain-English descriptions and transparent starting prices. |
| **3. Trust / Social Proof** | *"Are you real and reliable?"* | 2–3 customer quotes, hours, location or service area. |
| **4. Contact Form** | *"How do I reach you in 20 seconds?"* | Short 3–4 field form (Name, Email, Topic, Message) with clear confirmation when sent. |

---

## 2. How Static Contact Forms Send Real Email (No Backend Required!)

GitHub Pages hosts **static files** (HTML, CSS, JS)—it has no built-in email server. To send real emails from your static site, we use a **form-forwarding service** like **Web3Forms** (or Formspree):

1. Visitor fills out your HTML `<form>` and clicks **Send**.
2. Your form sends the submission to `https://api.web3forms.com/submit` along with your `access_key`.
3. Web3Forms emails the message straight to your inbox—free, fast, and zero server code!

> **Good Question: Is it safe to put a Web3Forms `access_key` in `index.html`?**  
> **Yes!** A Web3Forms Access Key is a *public routing ID*—anyone using it can only send messages *to* your email, never read your inbox or steal data. (Later in Day 18, you will learn why **database/payment secret keys** must NEVER go in HTML!)

---

## 3. SEO & Open Graph Meta Tags (Your Link Preview Card)

Put these inside `<head>` in `index.html` so both **Google Search** and **WhatsApp / Slack / LinkedIn** show a clean, professional card when someone shares your link:

```html
<!-- Google Search Title & Description -->
<title>BrightPath Math Tutoring | 1-on-1 High School &amp; SAT Prep</title>
<meta name="description" content="Calm, structured 1-on-1 math coaching in Oakwood and online. Book a free 20-minute diagnostic call." />

<!-- Open Graph Preview Card (WhatsApp, LinkedIn, Slack, iMessage) -->
<meta property="og:type" content="website" />
<meta property="og:title" content="BrightPath Math Tutoring" />
<meta property="og:description" content="Turn math stress into measurable confidence. Free 20-minute diagnostic call." />
<meta property="og:url" content="https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/" />
<meta property="og:image" content="https://example.com/your-preview-image.jpg" />
```

---

## 4. Mobile-First Quick Audit (Before Deploying)

Open Chrome DevTools (`Cmd+Shift+M` / `Ctrl+Shift+M`) and set width to **`375px` (iPhone SE)**:
- [ ] Zero horizontal scrolling left or right.
- [ ] All buttons and nav links are comfortable to tap (`min-height: 44px`).
- [ ] Text is large enough to read comfortably (`16px` body text, no tiny gray-on-gray text).
- [ ] Submitting the form disables the button briefly (*"Sending..."*), handles errors gracefully, and shows a clear green confirmation message.

---

## 5. Copy-Paste Antigravity Prompt for Customizing a Business Site

```text
Context: Look at `index.html` (our static site starter) and `SPEC.md` (which contains my chosen business brief).
Task: Update `index.html` to match the business brief completely — replace all brand names, colors, hero copy, 3 service cards with pricing, 2 testimonials, footer hours/location, and SEO/Open Graph meta tags.
Constraints:
- Keep clean HTML, CSS, and vanilla JS with zero build tools.
- Keep the existing Web3Forms contact form (`access_key` hidden input and JavaScript `fetch` handler) working.
- Use zero placeholder text (no "Lorem ipsum" or "Coming soon").
- Ensure clean responsive layout at 375px mobile width with 44px+ tap targets.
```
