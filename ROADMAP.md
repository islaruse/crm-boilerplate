# CRM Boilerplate – Roadmap

## Current State
- Auth works (signup/login/logout)
- Supabase connected
- Tables + RLS: profiles, contacts, interactions, tasks
- Contacts list + add works
- Tasks list + add works
- requireUser helper exists

---

## Milestone 1: App Shell + Navigation
Goal: product feel + shared layout

- Create (app) layout with nav
- Move dashboard/contacts/tasks/settings under (app)
- Ensure middleware still protects routes

Definition of Done:
- All app pages share nav
- Logout available everywhere

---

## Milestone 2: Billing Skeleton (No Stripe Yet)
Goal: prepare for monetization

- Create /settings/billing page (placeholder)
- Show plan status from profiles/subscriptions
- Add Upgrade button (non-functional placeholder)

Definition of Done:
- “Plan: Free” visible
- Clean place to wire Stripe later

---

## Milestone 3: Plan Gating (Free Limits)
Goal: enforce value boundary

- Set free limits:
  - contacts: 100
  - tasks: 200
  - interactions: 500
- Enforce on server actions before inserts
- Show upgrade prompt when blocked

Definition of Done:
- Limits enforced even if UI is bypassed

---

## Milestone 4: Stripe Integration
Goal: accept money

- Stripe Checkout for subscription
- Stripe webhook route
- subscriptions table updates (status/plan)
- Billing portal link

Definition of Done:
- Payment flips plan to Pro in DB
- App unlocks Pro features

---

## Milestone 5: Contact Detail + Interactions
Goal: real CRM workflow

- /contacts/[id] page
- Show contact fields + edit
- Show interaction timeline
- Add interaction form
- Attach tasks to contact

Definition of Done:
- Full “lead → followup → notes” loop works

---

## Milestone 6: Boilerplate Hardening
Goal: make it reusable

- Error handling + toast messaging
- Form validation (zod)
- Delete/edit actions
- Export CSV (Pro)
- README install steps
- .env.example

Definition of Done:
- Can clone and ship a new microapp in < 30 minutes

---

## Milestone 7: Template + Distribution
Goal: reuse easily

- Initialize git
- First clean commit
- Tag releases (v0.1, v0.2)
- Optional: GitHub template repo

Definition of Done:
- “Use this template” workflow works
