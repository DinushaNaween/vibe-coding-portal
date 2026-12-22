# Git Checkpoint Cheatsheet (Plain English)

Think of **Git** as a **video game save-point system** on your laptop, and **GitHub** as your **cloud backup locker + free website publisher**.

You do **not** have to memorize these commands. Keep this page open, or ask Google Antigravity to run the checkpoint step for you!

---

## 1. The 3 Commands You Actually Need Every Day

| Step | Command | Plain-English Meaning |
| :--- | :--- | :--- |
| **1. Look** | `git status` | *"What files changed since my last save-point?"* |
| **2. Stage** | `git add .` | *"Put all changed files into the box ready to save."* |
| **3. Save** | `git commit -m "Add tip validation"` | *"Lock in Save-Point #2 with a clear label."* |
| **4. Upload** | `git push` | *"Upload my new save-points to GitHub (and update my live website)."* |

---

## 2. First-Time Setup for a New Project Folder

Run these once per project folder (replace `YOUR-USERNAME` and `YOUR-REPO-NAME`):

```bash
git init
git branch -M main
git add .
git commit -m "Initial working version"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

> **First time using Git on a brand-new laptop?** Git will ask who you are once before letting you commit:
> ```bash
> git config --global user.name "Your Name"
> git config --global user.email "you@example.com"
> ```

---

## 3. Viewing History & Time-Traveling (Undo Disasters)

| Goal | Command | Plain-English Meaning |
| :--- | :--- | :--- |
| **See save-points** | `git log --oneline` | Lists your recent commits with short IDs (`a1b2c3d`) and messages. |
| **Undo unsaved mess in one file** | `git restore index.html` | *"Throw away broken edits to `index.html` since my last save-point."* |
| **Undo ALL unsaved edits** | `git restore .` | *"Reset every file back to my last clean save-point."* *(Careful: unsaved edits are erased!)* |
| **Ask Antigravity instead** | *"Show me `git status` and restore `index.html` back to the last commit."* | Safest option when you aren't sure what changed. |

---

## 4. Antigravity Prompts for Git (Copy-Paste)

- **Save a checkpoint:**
  > *"Run `git status` to see what changed. If everything looks clean, stage and commit with a clear message describing what we just finished."*
- **Recover from a bad AI edit:**
  > *"My last edit broke the layout. Show me `git diff` or `git status`, and safely restore my files to the last working commit."*
- **Sync with GitHub if push was rejected:**
  > *"My `git push` failed with `non-fast-forward`. Help me pull and merge from `origin main` safely without losing my local files."*

---

## 5. GitHub Pages Checklist (Free Live URL in 60 Seconds)

1. Open your repository on `github.com`.
2. Make sure your main page is named **`index.html`** (all lowercase!) in the root folder.
3. Click **Settings** (top tab) → **Pages** (left sidebar).
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, select **`main`** and **`/ (root)`**, then click **Save**.
6. Wait **30–90 seconds**, refresh the Settings → Pages screen, and click your live URL:
   `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`
