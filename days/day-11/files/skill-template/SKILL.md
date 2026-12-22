---
name: my-custom-skill
description: >-
  Summarizes what this skill accomplishes in one clear third-person sentence.
  Activate when the user asks to perform this specific workflow or mentions
  relevant trigger phrases.
---

# My Custom Skill

Briefly state the goal of this skill in 1–2 plain-English sentences for the agent.

## When to Use

- Describe the exact user situations where this skill applies.
- Optional: link to bulky checklists or examples kept in `./references/` so they are only loaded when needed, e.g. [reference-checklist.md](./references/reference-checklist.md).

## Steps

1. **Inspect Context:**
   - List which files or inputs the agent should check first.
2. **Perform the Core Workflow:**
   - Write concrete, verifiable actions (avoid vague advice like "make it nice").
3. **Validate the Result:**
   - Tell the agent how to double-check its work before replying (e.g., verify links, test edge cases, or confirm no unrelated files were changed).

## Output Format

- Specify exactly how the agent should present the result (for example: a 3-bullet summary, a Must Fix / Should Fix table, or a created `HANDOFF.md` file) plus browser test steps.
