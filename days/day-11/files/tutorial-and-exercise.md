# Day 11 Tutorial & Exercise: Build & Run Agent Skills

Today you will install the `website-qa-check` Skill on your Day 9 Business Website, fix real issues it discovers, and create one custom Skill of your own.

---

## Part 1: Guided Tutorial — Install & Run `website-qa-check` (15 Minutes)

### Step 1: Open Your Project
1. Open your **Day 9 Local Business Website** folder in Google Antigravity.  
   *(If your Day 9 folder isn't handy, use your Day 10 `day-10-habit-tracker` folder instead.)*

### Step 2: Create the Skill Folder & `SKILL.md`
1. Create the exact nested directory:
   ```text
   .agents/skills/website-qa-check/
   ```
2. Copy [sample-materials/website-qa-check/SKILL.md](./sample-materials/website-qa-check/SKILL.md) into:
   ```text
   .agents/skills/website-qa-check/SKILL.md
   ```
3. Check two details:
   - The filename is uppercase `SKILL.md`.
   - Line 1 starts with `---` (no blank line before it) and ends the YAML header with `---`.

### Step 3: Verify Discovery & Run the QA Audit
1. First, ask Antigravity:
   ```text
   List the project skills you detect right now without editing any files.
   ```
   **Confirm** `website-qa-check` appears in its answer.
2. Now trigger the skill with a natural request:
   ```text
   Please QA and inspect my website before I share it with customers.
   ```
   **Watch what happens:** Antigravity opens `SKILL.md`, walks through all 6 inspection steps, and hands you a plain-English report divided into **Must Fix**, **Should Fix**, and **Nice to Have**.

---

## Part 2: In-Class Exercise — Fix Findings & Create Your Own Skill (35 Minutes)

### Step 1: Fix at Least 2 Issues From Your QA Report (15 min)
1. Read through your **Must Fix** and **Should Fix** items.
2. Pick at least **2 concrete issues** (examples: a missing `<meta name="description">`, an image without `alt`, an empty `href="#"` link, a container wider than `375px`, or missing form validation).
3. Ask Antigravity:
   ```text
   Fix the top 2 issues from the QA report without breaking my working contact form or existing layout. Tell me how to verify each fix in Chrome.
   ```
4. Open your site in Chrome (`375px` mobile view + desktop view) and verify both fixes yourself!

### Step 2: Create 1 Custom Skill Using the Template (20 min)
Pick **one** repeatable workflow you want in your toolkit:
- **Option A (`mobile-thumb-audit`):** Checks every page at `375px` width for `44px+` buttons, readable `16px+` font sizes, and zero horizontal scrolling.
- **Option B (`client-handoff-doc`):** Scans your finished project and writes a friendly 1-page `HANDOFF.md` for a small-business client explaining how to edit text, check contact form emails, and view their live URL.
- **Option C (`copy-clarity-check`):** Reviews all headlines, buttons, and error messages on a site to ensure plain, friendly customer language with zero jargon or placeholder text.
- **Option D (Your Choice):** Any workplace or freelance checklist you wrote down in Day 10's take-home!

**Build it:**
1. Create `.agents/skills/<your-skill-name>/SKILL.md` (lowercase hyphenated folder name!).
2. Start from [sample-materials/skill-template/SKILL.md](./sample-materials/skill-template/SKILL.md).
3. Write a clear **third-person** `description` explaining *what* the skill does and *when* to activate it.
4. Write 4–6 clear numbered steps and a **Report / Output Format** section.
5. Test it in Antigravity with a natural prompt (without naming the file path) to confirm it activates and follows your steps!

### Step 3: Save Your Git Checkpoint
```bash
git add .
git commit -m "Day 11: Add website-qa-check and custom project skill"
```

---

## Stretch Goal (If You Finish Early)

Practice **Progressive Disclosure with `references/`**:
1. Inside your custom skill folder, create `.agents/skills/<your-skill-name>/references/examples.md` with 3 good vs. bad examples.
2. Link to it from `SKILL.md` using a relative Markdown link:
   ```markdown
   For examples of good vs. bad output, read [examples.md](./references/examples.md).
   ```
3. Re-run your skill and watch Antigravity pull in the reference file only when executing that step!

---

## Done Checklist (Before Leaving Class)

- [ ] `.agents/skills/website-qa-check/SKILL.md` is installed and runs cleanly.
- [ ] At least 2 QA findings fixed and verified in Chrome.
- [ ] 1 custom Skill created at `.agents/skills/<skill-name>/SKILL.md` with valid lowercase-hyphenated `name` and third-person `description`.
- [ ] Custom Skill tested in Antigravity chat and verified to follow its steps.
- [ ] Changes committed to Git.

---

## Take-Home Assignment (10–15 Minutes)

1. Copy `.agents/skills/website-qa-check/SKILL.md` into your **Day 10 Habit Tracker** folder as well.
2. Run `"Please QA my Habit Tracker before I share it"` and fix any **Must Fix** or **Should Fix** items it finds.
3. Push both updated repos (`day-09` and `day-10`) to GitHub so your skills travel with your code.
