#!/usr/bin/env sh
# Antigravity PreToolUse hook: blocks dangerous shell commands and hardcoded secrets.
# Reads camelCase JSON from stdin and writes JSON decision to stdout.

python3 -c '
import json
import re
import sys

try:
    payload = json.load(sys.stdin)
except Exception:
    print(json.dumps({"decision": "allow"}))
    sys.exit(0)

tool_call = payload.get("toolCall") or {}
tool_name = tool_call.get("name", "")
args = tool_call.get("args") or {}

if tool_name == "run_command":
    cmd = str(args.get("CommandLine", ""))
    danger_patterns = [
        (r"rm\s+-rf\s+/(?:\s|$)", "Blocked dangerous root delete command (rm -rf /)."),
        (r"git\s+push\s+.*--force", "Blocked force push to protect remote history."),
        (r"curl\s+.*\|\s*(?:sh|bash)", "Blocked piping remote script directly into shell."),
    ]
    for pattern, msg in danger_patterns:
        if re.search(pattern, cmd, re.IGNORECASE):
            print(json.dumps({"decision": "deny", "reason": msg}))
            sys.exit(0)

if tool_name in ("write_file", "edit_file"):
    text = str(args.get("Content", "")) + "\n" + str(args.get("Replacement", ""))
    target_path = str(args.get("Path", ""))
    secret_patterns = [
        (r"sk_live_[A-Za-z0-9]{10,}", "Blocked hardcoded Stripe live secret key (sk_live_...)."),
        (r"SUPABASE_SERVICE_ROLE_KEY\s*[:=]\s*[\"\x27]eyJ[A-Za-z0-9._-]{10,}", "Blocked hardcoded Supabase service_role key."),
        (r"-----BEGIN (?:RSA |EC )?PRIVATE KEY-----", "Blocked hardcoded private key block."),
    ]
    if not target_path.endswith((".md", ".sh")):
        for pattern, msg in secret_patterns:
            if re.search(pattern, text):
                print(json.dumps({"decision": "deny", "reason": msg}))
                sys.exit(0)

print(json.dumps({"decision": "allow"}))
'
