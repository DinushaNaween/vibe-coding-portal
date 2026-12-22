# Day 8 Student Notes: Git Checkpoints & Going Live

Today your work leaves your laptop and goes live on the real internet—for free!

---

## 1. Git vs. GitHub vs. GitHub Pages (Plain English)

| Tool | Everyday Analogy | What It Actually Does |
| :--- | :--- | :--- |
| **Git** | **Video Game Save-Points** | Lives inside your project folder on your laptop. Lets you save snapshots (`commits`) and jump back if an AI edit breaks something. |
| **GitHub** | **Cloud Backup Locker** | Website (`github.com`) that stores copies of your Git save-points online so you never lose work if your laptop breaks. |
| **GitHub Pages** | **Free Publishing Switch** | Turns your GitHub folder into a real live website (`https://username.github.io/project-name/`) in ~60 seconds. |

---

## 2. The Golden Rule of AI + Git

> **Save a Git checkpoint BEFORE asking Antigravity for a big new feature, and save another one AFTER you verify it works.**

Why? If Antigravity accidentally scrambles your layout or breaks a button, you never have to beg AI to "put it back how it was." You just restore your last save-point in 2 seconds!

---

## 3. Your 4 Everyday Checkpoint Steps

1. **Check what changed:** `git status`
2. **Stage your files:** `git add .`
3. **Save your checkpoint:** `git commit -m "Describe what you added"`
4. **Upload to GitHub:** `git push`

*(Tip: Keep `sample-materials/git-checkpoint-cheatsheet.md` bookmarked! You can also ask Antigravity to run these steps for you.)*

---

## 4. Two Important Rules for GitHub Pages

1. **Your main page MUST be named `index.html`** (all lowercase—not `Index.html` or `calculator.html`). Browsers look for `index.html` automatically.
2. **Wait 30–90 seconds after `git push`.** GitHub Pages rebuilds your site in the background. If you don't see your update immediately, wait 1 minute and hard refresh (`Cmd+Shift+R` on Mac, `Ctrl+Shift+R` on Windows).

---

## 5. Common Day 8 Glitches & Instant Fixes

| What Happened | Why It Happened | Instant Fix |
| :--- | :--- | :--- |
| `Author identity unknown` on first commit | Git doesn't know your name/email yet | Run once:<br>`git config --global user.name "Your Name"`<br>`git config --global user.email "you@example.com"` |
| `404 There isn't a GitHub Pages site here` | File isn't named `index.html`, or Pages needs 60 more seconds | Rename main file to `index.html`, push, and wait 60 seconds. |
| `rejected - non-fast-forward` when pushing | GitHub repo was created with a `README` file your laptop doesn't have | Ask Antigravity: *"Pull and merge `origin main` safely without losing my local files, then push."* |
| Terminal won't accept my GitHub password | GitHub no longer allows plain passwords in terminal | Sign in via **GitHub Desktop** or `gh auth login`, which opens a secure browser login window. |
| Still stuck on login after 3 minutes? | Classroom Wi-Fi / OS credential prompt | Use **Add file → Upload files** directly on `github.com` today so you still go live, and fix local login after class. |
