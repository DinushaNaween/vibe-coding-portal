# Day 11 Student Notes: Agent Skills (`.agents/skills/*/SKILL.md`)

**Today's Goal:** Package repeatable, multi-step workflows (like a pre-launch website QA inspection) into reusable **Agent Skills** that Antigravity loads only when needed.

---

## 1. The Big Idea: Wall Poster vs. Specialist SOP Binder

Last week you built `GEMINI.md`—your **Wall Poster** of always-on house rules.  
This week you add **Skills**—your **Specialist SOP Binders** sitting neatly on a shelf.

Think about a busy restaurant:
- **House Rules (`GEMINI.md`):** *"Wash hands, greet guests warmly, keep walkways clear."* → Everyone follows these 100% of the time.
- **SOP Binder (`SKILL.md`):** *"Friday Night Health & Safety Inspection"* or *"How to Handle a Catering Order."* → You don't tape a 40-step catering checklist onto every table! You keep the binder on the shelf and pull it down **only when that specific job happens**.

---

## 2. Progressive Disclosure (Why Skills Keep Antigravity Fast)

If you dumped 10 huge checklists into `GEMINI.md`, Antigravity would get distracted and waste its memory budget on instructions you aren't even using.

Skills solve this with **Progressive Disclosure** (three smart stages):
1. **Stage 1 — Reading the Spine Label (Always Loaded, Tiny):**  
   Antigravity only sees each Skill's `name` and `description`. That takes almost zero space.
2. **Stage 2 — Opening the Binder (Loaded On Demand):**  
   When your request matches a Skill's `description` (or you ask for the skill by name), Antigravity reads the full `SKILL.md` step-by-step instructions.
3. **Stage 3 — Checking the Appendix (Loaded Only If Needed):**  
   If `SKILL.md` links to extra files in `references/` or helper scripts in `scripts/`, Antigravity reads or runs them only during that step.

---

## 3. Exact Antigravity Skill Anatomy

Every project skill lives inside `.agents/skills/<skill-name>/`:

```text
your-project/
└── .agents/
    └── skills/
        └── website-qa-check/
            ├── SKILL.md        <-- Required: YAML header + step-by-step SOP
            ├── references/     <-- Optional: long checklists, brand guides, docs
            └── scripts/        <-- Optional: helper scripts for complex checks
```

### The `SKILL.md` Header (YAML Frontmatter)
Unlike `GEMINI.md`, every `SKILL.md` **must** start on line 1 with a `---` YAML frontmatter block containing `name` and `description`:

```markdown
---
name: website-qa-check
description: >-
  Audits a website or web app for mobile responsiveness, broken links, SEO meta
  tags, form validation, UI states, and common bugs. Activate when the user asks
  to inspect, review, QA, or check a website before sharing or deploying it.
---

# Website QA Check
...step-by-step instructions here...
```

### Rules for Good Frontmatter
- **`name`:** Lowercase and hyphenated, matching the folder name (e.g., `website-qa-check`, `client-handoff-notes`). No spaces or capital letters.
- **`description`:** Written in **third-person** (e.g., *"Audits..."*, *"Generates..."*, *"Checks..."*) and clearly states **both**:
  1. **What** the skill does.
  2. **When** Antigravity should activate it (*"Activate when the user asks to..."*).

---

## 4. Rules vs. Skills vs. Prompts: Cheat Sheet

| Need | Use This | Where It Lives |
| :--- | :--- | :--- |
| Standards Antigravity must follow **every turn** (colors, plain English, `375px` mobile, `textContent`) | **Rule** | `GEMINI.md` / `AGENTS.md` or `.agents/rules/*.md` |
| A repeatable **multi-step procedure** you run on specific occasions (QA audit, SEO review, handoff doc) | **Skill** | `.agents/skills/<skill-name>/SKILL.md` |
| A **one-time task** right now ("Change the hero photo to a bakery picture") | **Prompt** | Chat box |

---

## 5. Copy-Paste Prompts for Today

### Check Which Skills Antigravity Sees
```text
List all project skills currently available in .agents/skills/ with their names and one-line descriptions. Do not edit any files.
```

### Trigger `website-qa-check` Naturally
```text
Please QA and inspect my website before I deploy it.
```
*(Or trigger it explicitly anytime:)*
```text
Use the website-qa-check skill on this project.
```

### Fix Findings Safely
```text
Fix only the "Must Fix" items from the QA report one by one, and tell me how to verify each fix in Chrome.
```
