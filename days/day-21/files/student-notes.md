# Day 21 Student Notes: Side-Income Playbook, Demo Day & Graduation

**Congratulations—you made it to Day 21, the Grand Finale!** Twenty-one sessions ago, most of this room had never shipped a live website, written an AI rulebook (`GEMINI.md`), pushed a Git save-point, built a database with RLS, or audited an app for security flaws. Today you learn how to **package that skill safely** and celebrate your **live Capstone on Demo Day**.

---

## 1. What to Sell vs. What to Avoid (The Traffic Light Rule)

Your superpower as a non-engineer building with Google Antigravity is **speed, clarity, and reliability on clean scopes**—NOT building risky enterprise backends.

| Light | Project Type | Why It Fits Your Stack |
| :---: | :--- | :--- |
| **GREEN** *(Sell Confidently)* | 1-page local business site + Web3Forms contact form + SEO + mobile UX | Zero server maintenance, fast delivery, huge value for local services |
| **GREEN** *(Sell Confidently)* | Interactive quote/ROI calculators, booking inquiry pages, niche directories | Vanilla JS + optional `localStorage` or simple public data |
| **GREEN** *(Sell Confidently)* | Small internal team checklists, trackers, or calculators (with Supabase + Auth + RLS) | Solves painful spreadsheet chaos cleanly |
| **YELLOW** *(Proceed Carefully)* | Paid bookings / digital product checkout | **Only** via hosted **Stripe Payment Links**—never build custom credit card forms |
| **RED** *(Say No / Refer Out)* | Medical/HIPAA portals, banking/financial ledgers, multi-role marketplaces, custom password systems | Legal liability and security complexity outweigh side-income fees |

> **Track A (Workplace) Tip:** Swap "client" for **"manager or partner team."** The exact same scope, handoff checklist, and ownership rules protect you internally and show senior-level leadership!

---

## 2. The 4 Rules of Stress-Free Freelancing ("Fixed-Price Bakery Menu")

1. **Productized Fixed-Price Scope:** Never agree to *"I'll build whatever you want for an hourly guess."* Offer clear menu tiers (`pricing-and-scope-guide.md`):
   - **Tier 1 — Starter 1-Page Business Site:** **$400–$650** (5–7 days)
   - **Tier 2 — Conversion Site + Interactive Tool:** **$750–$1,200** (10–14 days)
   - **Tier 3 — Custom Micro-App / Team Tool:** **$1,200–$2,000** (2–3 weeks)
   - **Optional Monthly Care Plan:** **$50–$150/mo** (light updates + uptime & form checks)
2. **50% Deposit + 50% Before Launch:** Collect 50% upfront upon proposal approval and 50% *before* connecting the client's live custom domain.
3. **Cap Revisions at 2 Rounds:** Include **2 consolidated rounds** of text/color/layout tweaks. Big new feature requests ("Can we add a customer portal?") become a quoted **Phase 2 add-on**.
4. **Client Owns Their Accounts:** Domain registrar, Cloudflare/GitHub hosting, Web3Forms email, and Stripe all stay in the **client's name and email**. You hand off cleanly with `client-handoff-checklist.md`—no hostage situations, no lifetime emergency support!

---

## 3. Your 3-Minute Demo Day Formula (4 Beats, No Slides!)

| Time | Beat | What to Say & Show |
| :--- | :--- | :--- |
| **0:00 – 0:30** | **1. Hook & User** | Open your live HTTPS URL immediately. Name **who** it's for and the **painful problem** it eliminates in 2 sentences. |
| **0:30 – 2:00** | **2. Live Click-Through** | Walk through **1 complete workflow** live (ideally showing `375px` mobile view or your phone!). Real input → real output. |
| **2:00 – 2:30** | **3. QA & Security Win** | Share **1 real bug or security flaw** you caught during Day 20 (`website-qa-check`, `security-audit`, or Peer Bug Bash)—and fixed. |
| **2:30 – 3:00** | **4. Next Step** | Share your V2 idea, workplace rollout, or client pitch—then say *"Thank you!"* cleanly. |

### Three Golden Rules on Stage
- **Don't apologize:** Skip *"Sorry it's simple"* or *"I ran out of time for dark mode."* Working and shipped beats unfinished ambition every time.
- **Show the product, not the code:** Clients and teammates care about what the app *solves*, not CSS selectors.
- **If Wi-Fi hiccups, keep smiling:** Switch smoothly to your backup screenshots and keep narrating like a pro.

---

## 4. Being a Great Demo Day Peer
Keep your eyes on your classmates' demos (not your own code!) and jot **1 specific compliment** per block on your **Peer Applause Card** in `tutorial-and-exercise.md`. Hearing *"My dentist would totally pay for that!"* often sparks someone's very first client win.

---

## 5. Copy-Paste Antigravity Prompt for Your Take-Home Proposal

```text
Read sample-materials/client-proposal-template.md and sample-materials/pricing-and-scope-guide.md.
Customize a clean, ready-to-send 1-page Client Proposal for:
- Client Business: [e.g., Harborview Plumbing]
- Package: [e.g., Business Site + Quote Tool — $850 setup + $75/mo optional care]
- Core Deliverables: [List 3 concrete items]
- Timeline: [e.g., 14 days from deposit & content receipt]
Keep the language warm, clear, jargon-free, and include the 50/50 payment schedule and 2-revision cap.
```

---

## 6. Your 30-Day Post-Graduation Mission
Read **`sample-materials/what-to-learn-next.md`** and pick **ONE** small, real mission so you keep momentum after Day 21:
- **Mission A (Workplace Champion):** Ship 1 small tool for your actual team in the next 30 days.
- **Mission B (First Paid Client):** Send your customized Day 21 proposal to 3 friendly local businesses or contacts.
- **Mission C (Level-Up Builder):** After shipping 2–3 real projects, explore automations, Supabase Edge Functions, MCP servers, or TypeScript/React.

> **Your Golden Rule Forever:** Plan in `SPEC.md` → Guard with `GEMINI.md` & Hooks → Build 1 Brick → Test 4 UI States & `375px` Mobile → Commit to Git → Audit Security → Ship!
