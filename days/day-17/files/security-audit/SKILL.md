---
name: security-audit
description: >-
  Use this skill when the user asks to run a security audit, security check, or
  pre-launch safety review on a web application before deploying or sharing with
  clients. Scans for exposed secrets, missing Row-Level Security, XSS, and
  client-side trust flaws.
---

# Web App Security Audit

Perform a thorough, beginner-friendly security review of the current project using the [Vibe-Coder Security Checklist](./references/vibe-coder-owasp-checklist.md).

## Steps

1. **Read the Checklist:**
   - Open [vibe-coder-owasp-checklist.md](./references/vibe-coder-owasp-checklist.md) so you check every item systematically.
2. **Scan for Exposed Secrets & Unsafe Files:**
   - Search HTML, JS, CSS, and JSON files for hardcoded API keys, tokens, passwords, `service_role` keys, or private credentials.
   - Check `.gitignore` to verify `.env` and secret config files are excluded from Git.
3. **Check Frontend Trust & Injection Risks:**
   - Search for `innerHTML`, `outerHTML`, or `document.write` used with user-supplied or database-supplied strings (XSS risk; prefer `textContent`).
   - Flag any admin checks, pricing calculations, or access limits enforced *only* in browser JavaScript or `localStorage` without backend/database verification.
4. **Check Database & Auth Configuration (if Supabase/Backend is present):**
   - Look at any `.sql` schema files or client queries to confirm Row-Level Security (RLS) is enabled and policies scope data to `auth.uid() = user_id` (no wide-open `USING (true)` policies on private user data).
   - Confirm authentication is handled by a managed provider (such as Supabase Auth), never custom plain-text passwords.
5. **Check Forms, Bots & Billing Safety:**
   - Verify external links use `https://` and forms validate inputs before submission.
   - Remind the user to check bot protection (e.g., Turnstile/CAPTCHA) and API spending limits if calling paid APIs.
6. **Present a Plain-English Audit Report:**
   - Classify each finding as **CRITICAL**, **HIGH**, **MEDIUM**, or **LOW**, include the exact file and line number, explain *why it matters in real life*, and propose the minimal fix.
   - Ask for confirmation before modifying files, then re-verify after applying fixes.
