#!/usr/bin/env sh
# Antigravity PostToolUse hook: logs file write/edit activity to workspace .agent-change-log.txt.
# Always returns {} on stdout as required by Antigravity PostToolUse contract.

python3 -c '
import datetime
import json
import os
import sys

try:
    payload = json.load(sys.stdin)
    tool_call = payload.get("toolCall") or {}
    tool_name = tool_call.get("name", "unknown")
    args = tool_call.get("args") or {}
    target = args.get("Path", "unknown-path")
    cwd = payload.get("cwd") or os.getcwd()
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    log_path = os.path.join(cwd, ".agent-change-log.txt")
    with open(log_path, "a", encoding="utf-8") as f:
        f.write(f"[{timestamp}] {tool_name} -> {target}\n")
except Exception as exc:
    sys.stderr.write(f"change-logger warning: {exc}\n")

print("{}")
'
