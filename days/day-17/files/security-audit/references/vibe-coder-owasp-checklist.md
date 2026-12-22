# Vibe-Coder OWASP & Pre-Launch Security Checklist

Use this checklist during `security-audit` reviews.

## 1. Secrets & Repository Hygiene
- [ ] No private API keys (`sk_live_`, `sk-`, `SUPABASE_SERVICE_ROLE`, `AIza...` private keys, database passwords) in frontend `.html`, `.js`, or `.css`.
- [ ] `.gitignore` includes `.env`, `.env.local`, `*.pem`, and local credential files.
- [ ] Note: Supabase `URL` and public `anon` / `publishable` keys *are* safe in frontend code **only when** Row-Level Security (RLS) is properly configured.

## 2. Database Access Control (RLS / Authorization)
- [ ] Every table storing private or user-owned data has `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`.
- [ ] Policies verify `auth.uid() = user_id` on `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
- [ ] No accidental `USING (true)` policy left on private tables from early prototyping.

## 3. Never Trust the Browser
- [ ] Admin permissions, subscription status, and user quotas are verified on the server/database—not via `localStorage.getItem('isAdmin')`, URL parameters (`?admin=true`), or hidden CSS buttons.
- [ ] Prices, discounts, and payment totals are determined by the payment provider (e.g., Stripe Payment Link / Checkout) or backend, never trusted from a browser form field.

## 4. Cross-Site Scripting (XSS) & Injection
- [ ] User input or database text is rendered with `.textContent` (or safe framework escaping), never raw `.innerHTML` / `insertAdjacentHTML`.
- [ ] File uploads (if any) restrict allowed MIME types and maximum file size.
- [ ] SQL queries use parameterized/SDK methods (`.eq('id', value)`), never string concatenation.

## 5. Authentication & Accounts
- [ ] Passwords and sessions are managed by a trusted Auth provider (Supabase Auth, Firebase Auth, Clerk), never custom password tables.
- [ ] Logged-out users cannot view protected dashboard screens or trigger private queries.

## 6. Abuse, Bots & Surprise Bills
- [ ] Public forms or paid API endpoints have spam/bot protection or rate limiting.
- [ ] Cloud/AI accounts have monthly budget alerts or hard spending caps enabled.
- [ ] Production site is served exclusively over `https://`.
