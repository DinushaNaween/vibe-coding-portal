# Day 20 Student Notes: Capstone Sprint 2, Peer Bug Bash & Final Audit

Tonight is **Feature Freeze & Hardening Night** (Phase 5, Week 2 of 3 in our 21-day course). After building your vertical slice on **Day 19 (Capstone Kickoff & Sprint 1)**, tonight you stress-test, harden, and lock your live Capstone URL so you walk into **Day 21: Side-Income Playbook, Demo Day & Graduation** with confidence.

---

## 1. Why "Swap & Break" Beats Testing Alone

After staring at your own app for hours, you develop **Builder's Blindness**: you subconsciously tap only the buttons that work, type valid numbers, and glide past awkward wording.

When a partner tests your **live `https://` URL**:
- **Stay completely silent while they test.** Don't say *"Oh, click over there"* or *"Wait, you have to scroll down."* If a stranger needs coaching to use your site, your UI needs a clearer label or button!
- **Test the live HTTPS URL, never `localhost`.** Real users and clients don't sit at your laptop.
- **Treat every bug as gold.** Catching a broken button tonight means you shine on Day 21 Demo Day and in front of paying clients.

---

## 2. The 6-Point Bug Bash Attack Checklist

When testing your partner's live `https://` URL (on your **real phone** AND **Chrome DevTools**):

1. **5-Second Clarity Test:** Without asking them, can you tell who this app is for and what to click first?
2. **Phone Test (`375px`):** Does anything overflow off the right edge? Are buttons at least `44px` tall?
3. **Junk Input Test:** Submit an empty form, enter `-999`, enter `abc` in a number box, or type `<script>alert(1)</script>` into a text field.
4. **4 UI States Test (from Day 17):** What happens while loading? When the list is empty? When an error happens? After success?
5. **Dead Link & Console Test:** Click every link/tab and open Chrome DevTools (`F12` → **Console**). Are there any red errors or `404` missing files?
6. **Trust & Polish Test (from Day 18):** Is `<title>` accurate? Are images sharp with `alt` text? If it's a business site, is there a Privacy/Terms footer?

---

## 3. Running Your Two Built-In Antigravity Skills

Tonight you will run both Skills you built during the course (stored in `.agents/skills/`):

### Skill 1: `website-qa-check` (built on Day 11)
Checks HTML `<title>`, `<meta name="description">`, image `alt` tags, broken anchors, `375px` mobile widths, button tap targets, and JS edge cases.

```text
Use the website-qa-check skill on this project. List all Must Fix, Should Fix, and Nice to Have items in plain English, and wait for my confirmation before editing files.
```

### Skill 2: `security-audit` (built on Day 17)
Checks your codebase against the **Vibe-Coder OWASP Checklist**:
- **Exposed Secrets:** Flags `sk_live_`, `service_role`, private API keys, or missing `.gitignore` rules. *(Reminder: Supabase URL + public `anon` key are safe in frontend code **only** when RLS is enabled!)*
- **XSS (`innerHTML` vs. `textContent`):** Flags unsafe `innerHTML` rendering user or database strings.
- **Database Access (Supabase RLS):** Ensures every private table enforces `auth.uid() = user_id`—no leftover `USING (true)` policies!
- **Client-Side Trust:** Flags fake `localStorage.getItem('isAdmin')` or browser-only price trust.

```text
Use the security-audit skill on this project. Check every HTML, JS, CSS, JSON, and SQL file against the Vibe-Coder OWASP checklist. Classify findings as CRITICAL, HIGH, MEDIUM, or LOW, and propose minimal fixes.
```

---

## 4. Feature Freeze Rule (Important!)

After tonight's fix sprint, **do not add brand-new features** between Day 20 and **Day 21 Demo Day**. Only fix bugs, tighten copy, verify your live URL, and rehearse your 3-minute walkthrough. **Stable beats flashy every single time!**

---

## 5. Day 20 Take-Home: Rehearse Your 3-Minute Demo Day Walkthrough

Before **Day 21 (Side-Income Playbook, Demo Day & Graduation)**:
1. **Post your Live HTTPS URL in class chat** (double-checked on your phone after a hard refresh!).
2. **Practice your 3-minute live walkthrough** out loud twice using the **4-Beat Demo Clock**:
   - **0:00 – 0:30 · Hook:** Who is this app for, and what frustrating problem does it solve?
   - **0:30 – 2:00 · Live Click-Through:** Demo 1–2 core features live on your real HTTPS URL (no slides needed!).
   - **2:00 – 2:35 · QA / Security Win:** Share 1 real bug or security flaw caught during Bug Bash or `security-audit`—and how you hardened it.
   - **2:35 – 3:00 · Next Step:** One V2 idea you parked safely or how you'd pitch/use this app next month.
