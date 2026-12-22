# Day 12 Student Notes: Agent Hooks (`.agents/hooks.json`)

**Today's Goal:** Put automatic, unbreakable safety guards and audit logs around Google Antigravity so dangerous commands or secret leaks are stopped **before** they happen.

---

## 1. The Big Idea: Polite Sign vs. Airport Security Gate

Now you know all three ways to guide Antigravity:
- **Rules (`GEMINI.md`):** A **polite sign on the wall** (*"Please never save secret API keys in code"*). The AI reads it and tries to follow it—but an AI can still have a brain freeze.
- **Skills (`SKILL.md`):** A **specialist SOP binder** you pull off the shelf for big tasks like pre-launch QA.
- **Hooks (`.agents/hooks.json`):** An **automatic X-ray gate & logbook**. Hooks are real computer scripts—not AI prompts. They check what Antigravity is about to do and physically **allow**, **ask**, or **deny** it 100% of the time.

---

## 2. Where Hooks Live & How They Run

In Google Antigravity, project hooks live inside `.agents/hooks.json`:

```text
your-project/
└── .agents/
    ├── hooks.json                  <-- Hook rules & event wiring
    └── scripts/
        ├── secret-guard.sh         <-- Executable script (chmod +x)
        └── change-logger.sh        <-- Executable script (chmod +x)
```

> **Important Rule on Working Directory:**  
> Antigravity runs every hook command from **the folder containing `hooks.json`** (`.agents/`).  
> That's why `./scripts/secret-guard.sh` inside `.agents/hooks.json` points to `.agents/scripts/secret-guard.sh`!

---

## 3. The 6 Antigravity Lifecycle Events

| Event | When It Fires | Common Use |
| :--- | :--- | :--- |
| `SessionStart` | Once when a new chat session begins | Inject a startup reminder or environment check |
| `PreInvocation` | Right before the AI model is called | Add context or block a turn before thinking |
| **`PreToolUse`** | **Right BEFORE a tool runs** (`run_command`, `write_file`, `edit_file`) | **Block dangerous commands or leaked secrets** |
| **`PostToolUse`** | **Right AFTER a tool finishes** | **Log file edits, auto-format, or run checks** |
| `PostInvocation` | After tool calls in a turn finish | Inspect outputs or force another check |
| `Stop` | When the agent finishes its turn | Confirm tests/checks ran before stopping |

### Grouping `PreToolUse` and `PostToolUse`
Tool events use a **`matcher`** regex and a **`hooks`** list inside a named hook block in `.agents/hooks.json`:

```json
{
  "secret-guard": {
    "PreToolUse": [
      {
        "matcher": "run_command|write_file|edit_file",
        "hooks": [
          {
            "type": "command",
            "command": "./scripts/secret-guard.sh",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```
- `"matcher": "run_command|write_file|edit_file"` watches terminal commands and file writes/edits.
- `"matcher": "*"` watches *every* tool.

---

## 4. How Hooks Talk to Antigravity (JSON on `stdin` / `stdout`)

Think of a hook like a strict security officer taking a standardized form (`stdin`) and stamping a standardized reply (`stdout`):

1. **Input (`stdin`):** Antigravity sends a JSON object using **camelCase** keys:
   - `conversationId` — unique ID of the current chat
   - `workspacePaths` — list of workspace folders
   - `hookEventName` — e.g., `"PreToolUse"` or `"PostToolUse"`
   - `cwd` — the agent's project working directory
   - `stepIdx` — current step number
   - `toolCall.name` — which tool is running (e.g., `"write_file"`, `"run_command"`)
   - `toolCall.args` — tool arguments (e.g., `Path`, `Content`, `CommandLine`)

2. **Output (`stdout`):**
   - **`PreToolUse`** must print JSON with `"decision"`:
     - `"allow"` — let the tool run
     - `"deny"` — hard block! (`"reason"` explains why to the AI and you)
     - `"ask"` — ask you for permission (respects "Always Allow")
     - `"force_ask"` — always ask you for permission, even if previously allowed
     ```json
     {"decision": "deny", "reason": "Blocked hardcoded Stripe live secret key (sk_live_...)."}
     ```
   - **`PostToolUse`** must print an empty JSON object:
     ```json
     {}
     ```

3. **Why Python 3 inside `sh`?**  
   Our `.sh` scripts call `python3` to read and write JSON safely—no extra tools like `jq` needed!

---

## 5. Golden Rules for Hook Scripts

1. **Make every `.sh` file executable:**
   ```bash
   chmod +x .agents/scripts/*.sh
   ```
2. **Keep `stdout` 100% pure JSON:** Never put `echo "Hello"` in a hook script! Any extra text printed to `stdout` breaks JSON parsing. (Send debug logs to `stderr` or append them to a log file like `.agent-change-log.txt`.)
3. **Never block `.md` checklists from teaching examples:** Notice our `secret-guard.sh` skips `.md` and `.sh` files when scanning for dummy secret patterns so your notes and scripts don't block themselves!
