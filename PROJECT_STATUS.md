# CRM Boilerplate – Project State

## Environment
- Windows 10
- WSL2 Ubuntu 24.04
- Node via nvm (v24 LTS)
- Docker integrated but not currently required
- Next.js 16 App Router
- Supabase project connected
- Email confirmations disabled (V1)

## Completed

### Infrastructure
- WSL setup
- Node via nvm
- Next.js scaffold
- Supabase client + server helpers
- Middleware auth protection

### Auth
- Signup page
- Login page
- Logout route
- Session working
- Email confirmations disabled

### Database
- profiles table
- contacts table
- interactions table
- tasks table
- RLS enabled on all

### CRM Features
- Contacts page (add + list)
- Tasks page (add + list)
- requireUser helper extracted

---

## Next Planned Steps

1. App layout shell (shared navigation)
2. Billing placeholder route
3. Plan gating (free limits)
4. Stripe integration
5. Contact detail page
6. Interaction logging UI
7. Delete/edit actions
8. Basic dashboard metrics
9. Extract reusable patterns
10. Lock as reusable template repo

---

## Goal

Turn this into a reusable SaaS boilerplate for future microapps.
