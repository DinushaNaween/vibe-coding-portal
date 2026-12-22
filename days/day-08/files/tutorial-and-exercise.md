# Day 8 Tutorial & Exercise: Save Checkpoints & Deploy Live

**Time:** 50 minutes in class (15 min Guided Tutorial + 35 min Exercise)  
**Starting Point:** Your working Day 7 calculator folder (or `../day-07-structured-prompting-debugging/sample-materials/day-06-calculator-starter/index.html` as a Lifeboat).

---

## Part 1: Guided Tutorial — First Save-Point & Push to GitHub (15 Minutes)

Follow along step by step with the instructor.

### Step 1: Check Your Folder & Git Identity
1. Make sure your main web page file is named **`index.html`** (all lowercase).
2. Open your project folder in **Google Antigravity** and open the integrated terminal (or your computer's Terminal / Git Bash).
3. Run `git --version` to verify Git is installed.
4. Tell Git who you are (only needed once per laptop):
   ```bash
   git config --global user.name "Your Full Name"
   git config --global user.email "your-github-email@example.com"
   ```

### Step 2: Create Save-Point #1 Locally
Run these commands inside your project folder (or ask Antigravity to run them for you):
```bash
git init
git branch -M main
git add .
git commit -m "Checkpoint 1: Working Day 7 calculator"
```
Run `git log --oneline` — you should see your first save-point!

### Step 3: Create an Empty Repository on GitHub
1. Log in to [https://github.com](https://github.com).
2. Click the **+** icon (top right) → **New repository**.
3. Name it something clean like `tip-splitter` or `smart-calculator` (no spaces!).
4. Choose **Public** (required for free GitHub Pages).
5. **Leave "Add a README file" UNCHECKED.** (Creating an empty repo prevents merge conflicts.)
6. Click **Create repository**.

### Step 4: Upload (Push) Your Code to GitHub
Copy the two `git remote` / `git push` lines shown on GitHub under *"…or push an existing repository from the command line"*:
```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```
*(If a browser window pops up asking you to sign in to GitHub, click **Authorize**.)*  
Refresh your GitHub browser tab—your `index.html` and `SPEC.md` should now be visible on `github.com`!

---

## Part 2: In-Class Exercise — Go Live, Update, Rollback & Phone Test (35 Minutes)

### Task 1: Publish Your Live Website with GitHub Pages
1. On your repository page on `github.com`, click **Settings** (top menu).
2. Click **Pages** in the left sidebar.
3. Under **Build and deployment → Source**, keep **Deploy from a branch**.
4. Under **Branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. Wait **45–60 seconds**, refresh the page, and look at the top box:
   **"Your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`"**
6. Click that link! **Your app is now on the public internet.** Open that same URL on your **smartphone** right now!

### Task 2: Save-Point #2 — Make a Live Update
1. Back in Antigravity, ask for a small, clean improvement (use the 3-Part Prompt Formula!):
   ```text
   Context: Look at `index.html` in this project.
   Task: Add a clean footer at the bottom of the card that says "Built by [Your Name]" and add a subtle hover/focus highlight on inputs.
   Constraints: Keep all existing math, validation, and history working cleanly on 375px mobile screens.
   ```
2. Test it locally in Chrome first! Never commit broken code.
3. Now save **Checkpoint 2** and push it live:
   ```bash
   git status
   git add .
   git commit -m "Checkpoint 2: Add personal footer and input focus polish"
   git push
   ```
4. Wait ~60 seconds, then hard refresh your live `github.io` URL (`Cmd+Shift+R` / `Ctrl+Shift+R`) to watch your live website update!

### Task 3: Practice the "Time-Travel" Rollback Drill
Practice recovering from a mistake **before** a real panic ever happens:
1. Open `index.html` and intentionally delete a closing `</div>` or change the background color to bright neon pink (`#ff00ff`), then save (`Cmd+S` / `Ctrl+S`).
2. Preview locally in Chrome—confirm it looks awful/broken.
3. Do **not** manually undo! Run:
   ```bash
   git status
   git restore index.html
   ```
4. Refresh Chrome—your clean Checkpoint 2 version returns instantly!

### Task 4: Partner Phone Swap (Peer Test)
1. Share your live `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/` link with **2 classmates** seated near you (via class chat or short link).
2. Open **their** live URLs on your own phone and test:
   - Does it load with zero horizontal scrolling?
   - Can you tap every button comfortably with your thumb?
   - What happens if you enter a blank or negative number?
3. Give each classmate one compliment and one tiny suggestion!

### Stretch Goals (If You Finish Early)
1. Add a custom **README.md** on your laptop explaining what your calculator does and including a clickable link to your live GitHub Pages URL, then `git add .`, `git commit -m "Add project README"`, and `git push`.
2. Add a `<link rel="icon" ...>` emoji favicon in `index.html` so your browser tab looks polished.

---

## Done Checklist (Before Leaving Class)

- [ ] `git log --oneline` shows at least **2 clean commits** (Checkpoints 1 & 2).
- [ ] All project files are backed up on `github.com`.
- [ ] Your live `https://<username>.github.io/<repo>/` URL loads cleanly on both laptop and smartphone.
- [ ] You tested `git restore` at least once and saw how fast it recovers a broken edit.
- [ ] You tested at least 1 classmate's live URL on your phone.

---

## Take-Home Prep for Day 9 (5 Minutes)

Next week (Day 9), we build **High-Value Static Business Websites** with real email-sending contact forms! Before next class:

1. **Choose a Business Idea:** Pick one local business or freelance service you'd like to build a website for (a real business you know, your own side hustle, or one of our 4 sample briefs: neighborhood cafe, private tutor, fitness coach, or freelance bookkeeper).
2. **Gather Real Details (Optional):** Think of 3 services/prices, an address or service area, and a business tagline so your site has zero fake placeholder text.
3. **Email Ready for Web3Forms:** Have access to an email inbox where you can receive a free **Web3Forms Access Key** during Day 9 (no password or credit card required—takes 15 seconds!).
