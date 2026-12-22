# Day 10 Tutorial & Exercise: Build with Always-On Rules

Today you will set up a `GEMINI.md` handbook in Google Antigravity, verify that it is active, and build a mobile-ready **Daily Habit / Task Tracker** with a single short prompt.

---

## Part 1: Guided Tutorial (15 Minutes — Follow Along Together)

### Step 1: Create a Fresh Project Folder
1. Create a new folder named `day-10-habit-tracker` inside your workspace (or desktop projects folder).
2. Open `day-10-habit-tracker` in Google Antigravity.
3. Optional but recommended: initialize Git right away so you have a clean starting save-point:
   ```bash
   git init
   ```

### Step 2: Add Your `GEMINI.md` Rule File
1. Copy [sample-materials/GEMINI.md](./sample-materials/GEMINI.md) into the **root** of `day-10-habit-tracker/GEMINI.md` (or create a new file named `GEMINI.md` and paste the contents in).
2. Double-check two things:
   - The filename is **exactly** `GEMINI.md` (not `GEMINI.md.txt`).
   - There is **no** `---` YAML header at line 1—just plain Markdown starting with `# Project Rules`.

### Step 3: Verify Antigravity Reads Your Rules
In Antigravity chat, send this exact check prompt:
```text
Read my active GEMINI.md rules and summarize them in 4 short bullet points. Do not create or edit any files yet.
```
**Expected result:** Antigravity accurately lists your Communication, Tech Stack, Mobile-First UI, and Safety rules.  
*(If it says it doesn't see any rules, check your folder path and filename spelling right away!)*

---

## Part 2: In-Class Exercise — Customize Rules & Build Your Habit Tracker (35 Minutes)

### Step 1: Customize `GEMINI.md` for Your Style (5 min)
Open `day-10-habit-tracker/GEMINI.md` and add **at least 2 custom rules** of your own. Ideas:
- **Brand Colors:** *"Use warm slate `#1E293B` text, `#FFFFFF` cards, and `#0D9488` teal accent buttons."*
- **Persistence:** *"Save habits in browser `localStorage` so refreshing the page keeps today's progress."*
- **Friendly UX:** *"Show a confirmation message before deleting all habits, and show a celebratory summary when 100% of habits are checked off."*

### Step 2: Build the App in One Short Prompt (10 min)
Notice we are **not** repeating mobile rules, safety rules, or coding style in the prompt—`GEMINI.md` already enforces them! Send:
```text
Build a Daily Habit Tracker web app in index.html (with style.css and app.js or clean inline sections).
Users should be able to:
1. Add a new daily habit (e.g., "Drink 2L water", "Read 15 minutes").
2. Toggle each habit as done/not done for today.
3. See a live progress summary (e.g., "2 of 4 habits completed").
4. Delete a single habit or reset today's checkmarks.
```

### Step 3: Inspect & Stress-Test Every Rule (15 min)
Open `index.html` in Google Chrome and test these **5 quality checks**:
1. **Communication Check:** Did Antigravity explain its plan in plain English and tell you how to test it?
2. **Mobile Width (`375px`) Check:** Open Chrome DevTools (`Cmd+Option+J` on Mac / `Ctrl+Shift+J` on Windows), click the **Toggle Device Toolbar** icon (phone/tablet icon), and choose `375px` width (iPhone SE). Confirm there is **zero horizontal scrolling**.
3. **Tap Target Check:** Right-click a button → **Inspect**. Check that buttons are comfortably tall (`44px+`) for a thumb tap.
4. **Empty & Error State Check:**
   - Delete all habits: do you see a friendly **Empty State** message (like *"No habits yet—add your first one above!"*)?
   - Click **Add** with a blank text box: does it block the blank entry and show a friendly **Error State** message?
5. **Security (`textContent` vs. `innerHTML`) Check:**
   - Try typing `<b>Hello</b>` as a habit name and clicking **Add**.
   - **Pass:** You literally see `<b>Hello</b>` printed on screen as normal text.
   - **Fail:** It turns bold (**Hello**) because Antigravity accidentally used `innerHTML`. If that happens, tell Antigravity: *"You broke our GEMINI.md safety rule—switch innerHTML to textContent."*

### Step 4: Save Your Git Checkpoint (5 min)
Once all 5 checks pass, ask Antigravity (or run in terminal):
```bash
git add .
git commit -m "Day 10: Add GEMINI.md project rules and mobile-ready Habit Tracker"
```

---

## Stretch Goal (If You Finish Early)

Try **Multi-File Rules** using `.agents/rules/`:
1. Create a folder `.agents/rules/` inside `day-10-habit-tracker/`.
2. Move your visual/brand guidelines into `.agents/rules/brand.md` (plain Markdown, no frontmatter).
3. Ask Antigravity: *"Add a 'Current Streak' badge using our active rules."* Verify it still reads both `GEMINI.md` and `.agents/rules/brand.md`!

---

## Done Checklist (Before Leaving Class)

- [ ] `GEMINI.md` sits in the root of `day-10-habit-tracker/` (plain Markdown, no frontmatter, under 24 KB).
- [ ] At least 2 custom rules added to `GEMINI.md`.
- [ ] Habit Tracker works cleanly at `375px` mobile width with zero horizontal overflow.
- [ ] Blank input shows a friendly error, empty list shows an empty state, and `<b>Hello</b>` renders as literal text.
- [ ] Git commit created for Day 10.

---

## Take-Home Assignment (15 Minutes)

1. Copy your polished `GEMINI.md` into your **Day 9 Local Business Website** folder.
2. Customize the brand colors and tone section inside that `GEMINI.md` to match your Day 9 business.
3. Ask Antigravity: *"Review my Day 9 website against GEMINI.md and list up to 3 small improvements (without breaking my working contact form)."* Apply the improvements, test in Chrome, and `git push` to update your live GitHub Pages site.
4. **Think ahead for Day 11:** Write down **one multi-step checklist** you find yourself asking Antigravity to repeat across projects (for example: *"check my site for broken links, mobile issues, and SEO tags before launch"*). Next week you'll turn that checklist into a reusable **Agent Skill**!
