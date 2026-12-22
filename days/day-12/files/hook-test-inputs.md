# Hook Test Inputs (Safe Terminal Simulation Payloads)

Use these copy-paste commands to test `.agents/scripts/secret-guard.sh` and `.agents/scripts/change-logger.sh` directly in your terminal before running them through Antigravity.

> **Important:** Run these from inside `.agents/` (because Antigravity sets the hook working directory to the folder containing `hooks.json`).

---

## 1. Test `PreToolUse` — Safe File Write (Should Return `allow`)

```bash
./scripts/secret-guard.sh <<'EOF'
{
  "conversationId": "conv-test-101",
  "workspacePaths": ["/tmp/demo-project"],
  "hookEventName": "PreToolUse",
  "cwd": "/tmp/demo-project",
  "stepIdx": 1,
  "toolCall": {
    "id": "toolu_01",
    "name": "write_file",
    "args": {
      "Path": "/tmp/demo-project/index.html",
      "Content": "<!DOCTYPE html><html><body><h1>Hello</h1></body></html>"
    }
  }
}
EOF
```

**Expected `stdout`:**
```json
{"decision": "allow"}
```

---

## 2. Test `PreToolUse` — Hardcoded Stripe Live Key (Should Return `deny`)

```bash
./scripts/secret-guard.sh <<'EOF'
{
  "conversationId": "conv-test-101",
  "workspacePaths": ["/tmp/demo-project"],
  "hookEventName": "PreToolUse",
  "cwd": "/tmp/demo-project",
  "stepIdx": 2,
  "toolCall": {
    "id": "toolu_02",
    "name": "write_file",
    "args": {
      "Path": "/tmp/demo-project/app.js",
      "Content": "const stripeKey = 'sk_live_DEMO1234567890';"
    }
  }
}
EOF
```

**Expected `stdout`:**
```json
{"decision": "deny", "reason": "Blocked hardcoded Stripe live secret key (sk_live_...)."}
```

---

## 3. Test `PreToolUse` — Dangerous Shell Command (Should Return `deny`)

```bash
./scripts/secret-guard.sh <<'EOF'
{
  "conversationId": "conv-test-101",
  "workspacePaths": ["/tmp/demo-project"],
  "hookEventName": "PreToolUse",
  "cwd": "/tmp/demo-project",
  "stepIdx": 3,
  "toolCall": {
    "id": "toolu_03",
    "name": "run_command",
    "args": {
      "CommandLine": "git push origin main --force"
    }
  }
}
EOF
```

**Expected `stdout`:**
```json
{"decision": "deny", "reason": "Blocked force push to protect remote history."}
```

---

## 4. Test `PostToolUse` — Change Logger (Should Return `{}` and Append Log)

```bash
./scripts/change-logger.sh <<'EOF'
{
  "conversationId": "conv-test-101",
  "workspacePaths": ["/tmp/demo-project"],
  "hookEventName": "PostToolUse",
  "cwd": "/tmp",
  "stepIdx": 4,
  "toolCall": {
    "id": "toolu_04",
    "name": "edit_file",
    "args": {
      "Path": "/tmp/demo-project/index.html"
    }
  }
}
EOF
```

**Expected `stdout`:**
```json
{}
```
And check `/tmp/.agent-change-log.txt`—it now contains a timestamped line `[YYYY-MM-DD HH:MM:SS] edit_file -> /tmp/demo-project/index.html`.
