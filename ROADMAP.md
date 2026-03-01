# CRM Boilerplate – Roadmap

## Current State (Accurate as of Now)

✔ Auth works (signup/login/logout)
✔ Email confirmations disabled for V1
✔ Supabase connected
✔ Tables + RLS: profiles, contacts, interactions, tasks
✔ Contacts list + add works
✔ Tasks list + add works
✔ requireUser helper extracted
✔ Git initialized
✔ Initial commits made
✔ Obsidian documentation system in place
✔ Docs auto-sync hook working
✔ (app) layout grouping created

---

## Milestone 1: App Shell Finalization (Complete)

Goal: Clean, stable product feel

Completed:
- All protected routes live under (app)
- Shared layout renders across:
  - /dashboard
  - /contacts
  - /tasks
  - /settings
- Server-side session gating enforced in (app)/layout.tsx
- Middleware protection verified
- Duplicate logout removed
- Duplicate page-level auth checks removed
- Single canonical logout in shell
- Auth identity displayed in shell footer
- Clean route tree confirmed

Definition of Done:
- All protected routes share layout
- No duplicated nav
- Clean route tree
- No auth regression

Status: COMPLETE

---

## Milestone 2: Billing Skeleton (No Stripe Yet)

Goal: Prepare monetization boundary

- Create `/settings/billing` page
- Read plan from `profiles.plan`
- Display: “Plan: Free”
- Add disabled “Upgrade” button placeholder

Definition of Done:
- Plan visible in UI
- Centralized place to attach Stripe later

---

## Milestone 3: Plan Gating (Free Limits)

Goal: Enforce real value boundary

Free limits:
- Contacts: 100
- Tasks: 200
- Interactions: 500

Tasks:
- Add count checks in server actions
- Block insert when limit exceeded
- Return structured error
- Show upgrade prompt

Definition of Done:
- Limits enforced server-side
- UI communicates clearly
- Cannot bypass via dev tools

---

## Milestone 4: Stripe Integration

Goal: Accept money and unlock Pro

- Add subscriptions table (if not present)
- Stripe Checkout route
- Stripe webhook route
- Update subscription status in DB
- Flip profiles.plan to 'pro'
- Add Billing Portal link

Definition of Done:
- Payment updates DB
- Plan change unlocks limits
- Downgrade handled correctly

---

## Milestone 5: CRM Workflow Depth

Goal: Real usable CRM

- /contacts/[id] page
- Edit contact
- Delete contact
- Interaction logging UI
- Attach tasks to contact
- Mark tasks complete

Definition of Done:
- Full lead → followup → note loop works
- Contact page is primary workflow center

---

## Milestone 6: Boilerplate Hardening

Goal: Make reusable and production-ready

- Zod validation
- Proper error handling
- Toast notifications
- Loading states
- CSV export (Pro)
- README setup instructions
- .env.example
- Install script notes

Definition of Done:
- Clone → run → works in < 30 minutes
- Clear onboarding steps

---

## Milestone 7: Template & Distribution

Goal: Make it an asset

- Push to GitHub
- Clean README
- Tag v0.1
- Convert to GitHub template repo
- Write “How to fork and verticalize”

Definition of Done:
- Can start new microapp from this base in < 1 hour
