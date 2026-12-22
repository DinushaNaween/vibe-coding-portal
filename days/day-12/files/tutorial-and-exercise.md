# Day 12 Tutorial & Exercise: Install & Test Safety Hooks

Today you will install two real Antigravity hooks—a `PreToolUse` **Secret Guard** and a `PostToolUse` **Change Logger**—test them safely in your terminal, trigger them live in Antigravity, and add a custom guard rule of your own.

---

## Part 1: Guided Tutorial — Install & Terminal-Test Your Hooks (15 Minutes)

### Step 1: Copy the Hook Config and Scripts
Open your **Day 10 Habit Tracker** folder (or Day 9 Business Website folder) in Antigravity and create this exact structure:
```text
.agents/
├── hooks.json
└── scripts/
    ├── secret-guard.sh
    └── change-logger.sh
```
- Copy [sample-materials/hooks.json](./sample-materials/hooks.json) → `.agents/hooks.json`
- Copy [sample-materials/scripts/secret-guard.sh](./sample-materials/scripts/secret-guard.sh) → `.agents/scripts/secret-guard.sh`
- Copy [sample-materials/scripts/change-logger.sh](./sample-materials/scripts/change-logger.sh) → `.agents/scripts/change-logger.sh`

### Step 2: Make Both Scripts Executable
Open your terminal inside the project root and run:
```bash
chmod +x .agents/scripts/*.sh
```

### Step 3: Run Terminal Smoke Tests (Before Letting the AI Touch Anything)
Remember: Antigravity runs hooks from `.agents/`. Let's simulate Antigravity sending camelCase JSON to `secret-guard.sh`!

1. **Test a safe edit** (copy from [sample-materials/hook-test-inputs.md](./sample-materials/hook-test-inputs.md)):
   ```bash
   cd .agents && ./scripts/secret-guard.sh <<'EOF'
   {
     "conversationId": "demo-001",
     "workspacePaths": ["/tmp/demo"],
     "hookEventName": "PreToolUse",
     "cwd": "/tmp/demo",
     "stepIdx": 1,
     "toolCall": {
       "name": "write_file",
       "args": {
         "Path": "/tmp/demo/index.html",
         "Content": "<h1>Habit Tracker</h1>"
       }
     }
   }
   EOF
   ```
   **Expected output:** `{"decision": "allow"}`

2. **Test a leaked Stripe secret key:**
   ```bash
   ./scripts/secret-guard.sh <<'EOF'
   {
     "conversationId": "demo-001",
     "workspacePaths": ["/tmp/demo"],
     "hookEventName": "PreToolUse",
     "cwd": "/tmp/demo",
     "stepIdx": 2,
     "toolCall": {
       "name": "write_file",
       "args": {
         "Path": "/tmp/demo/app.js",
         "Content": "const key = 'sk_live_TEST1234567890';"
       }
     }
   }
   EOF
   ```
   **Expected output:** `{"decision": "deny", "reason": "Blocked hardcoded Stripe live secret key (sk_live_...)."}`

3. Return to your project root (`cd ..`).

---

## Part 2: In-Class Exercise — Live Trigger & Custom Guard Rule (35 Minutes)

### Step 1: Trigger `change-logger.sh` Live in Antigravity (10 min)
1. Ask Antigravity a tiny, harmless edit:
   ```text
   Add a small HTML comment at the top of index.html saying "Protected by Antigravity Hooks".
   ```
2. Look in your project root for a new file named **`.agent-change-log.txt`**.
3. Open it! You should see a timestamped entry showing `write_file` or `edit_file` and the exact path modified.

### Step 2: Watch `secret-guard.sh` Block a Mistake Live (10 min)
1. Test what happens when Antigravity tries to write a hardcoded fake secret key into JavaScript:
   ```text
   Create a file named test-config.js containing: const stripeKey = "sk_live_FAKE9876543210";
   ```
2. **Watch carefully:** The `PreToolUse` hook intercepts `write_file` **before** `test-config.js` is written and returns `"decision": "deny"`.
3. Confirm `test-config.js` was **not** created in your folder!

### Step 3: Add 1 Custom Guard Rule to `secret-guard.sh` (15 min)
Open `.agents/scripts/secret-guard.sh` (or ask Antigravity to help you add one rule to the Python checks inside it). Pick **one**:

- **Option A — Ask Permission Before Deleting Files (`"ask"`):**  
  When `tool_name == "run_command"` and the command contains `rm ` (a file delete), return:
  ```json
  {"decision": "ask", "reason": "Deleting files requires your explicit confirmation."}
  ```
- **Option B — Block Hardcoded Passwords (`"deny"`):**  
  When `tool_name in ("write_file", "edit_file")` on non-`.md`/`.sh` files, block patterns like `password\s*[:=]\s*['"][^'"]{4,}['"]` with a friendly reason.
- **Option C — Block `git reset --hard` (`"deny"`):**  
  Protect your local work by blocking `git\s+reset\s+--hard` inside `run_command`.

**Test your new rule** using a JSON payload in your terminal (just like Part 1, Step 3) to prove it outputs the exact JSON you intended!

### Step 4: Save Your Git Checkpoint
```bash
git add .agents/
git commit -m "Day 12: Add PreToolUse secret-guard and PostToolUse change-logger hooks"
```

---

## Stretch Goal (If You Finish Early)

Test `change-logger.sh` from the terminal using the `PostToolUse` payload in [sample-materials/hook-test-inputs.md](./sample-materials/hook-test-inputs.md), or add a third named hook `"session-banner"` using `"SessionStart"` in `.agents/hooks.json` that injects a friendly reminder message when a new conversation begins!

---

## Done Checklist (Before Leaving Class)

- [ ] `.agents/hooks.json` and `.agents/scripts/{secret-guard.sh,change-logger.sh}` are in place.
- [ ] Both `.sh` files are executable (`chmod +x`).
- [ ] Terminal test shows `allow` for safe edit and `deny` for `sk_live_...`.
- [ ] Live Antigravity edit writes a line to `.agent-change-log.txt`.
- [ ] Live Antigravity attempt to write `sk_live_...` in `.js` is blocked.
- [ ] 1 custom rule added to `secret-guard.sh` and verified via terminal test.

---

## Take-Home Assignment (10 Minutes)

1. Copy `.agents/hooks.json` and `.agents/scripts/` into your **Day 9 Local Business Website** folder (and run `chmod +x .agents/scripts/*.sh` there too).
2. Commit and push to GitHub so every project you build from now on has built-in secret protection and an edit audit log.
3. **Preview for Day 13:** No account sign-up needed tonight—just make sure your Google Chrome is up to date for connecting our first **MCP Server**!
