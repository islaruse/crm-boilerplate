# CRM Boilerplate – Decisions Log

This file records choices that affect architecture so future changes stay deliberate.

## Single-user only (V1)
Decision:
- No orgs, no teams, no roles.

Why:
- Faster shipping and fewer RLS mistakes.
- Validates monetization before multi-tenant complexity.

Upgrade path:
- Add orgs + org_members later if revenue demands.

---

## Supabase as backend
Decision:
- Supabase handles auth + DB + RLS.

Why:
- Fastest path to secure multi-user patterns later.
- Postgres is durable and portable.

---

## RLS always on
Decision:
- RLS enabled for all user-owned tables.

Why:
- Security enforced at DB level.
- Prevents accidental cross-user leakage.

---

## Server actions for writes
Decision:
- Inserts/updates happen server-side.

Why:
- Centralized auth checks.
- Avoids client-side secret exposure.

---

## Email confirmations disabled (V1)
Decision:
- Confirm email OFF for local/V1.

Why:
- Removes friction during development/testing.

Upgrade path:
- Re-enable for production.
- Add captcha/rate limiting if needed.

---

## Next.js App Router + SSR Supabase helpers
Decision:
- Use @supabase/ssr with client/server helpers and middleware.

Why:
- Correct cookie handling with protected routes.
- Clear separation of client vs server access.
