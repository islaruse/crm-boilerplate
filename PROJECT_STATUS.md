# CRM Boilerplate – Project State

## Environment
- Windows 10
- WSL2 Ubuntu 24.04
- Node via nvm (v24 LTS)
- Docker integrated (not required for dev)
- Next.js 16 App Router
- Supabase project connected
- Email confirmations disabled (V1)

---

## Completed

### Infrastructure
✔ WSL setup
✔ Node via nvm
✔ Next.js scaffold
✔ Supabase client + server helpers
✔ Middleware auth protection
✔ (app) route grouping created
✔ Shared layout implemented
✔ Server-side session gating enforced in (app)/layout.tsx
✔ Duplicate page-level auth checks removed
✔ Single canonical logout in shell
✔ Auth identity displayed in shell footer

### Auth
✔ Signup page
✔ Login page
✔ Logout route
✔ Session working
✔ Email confirmations disabled

### Database
✔ profiles table
✔ contacts table
✔ interactions table
✔ tasks table
✔ RLS enabled on all tables

### CRM Features
✔ Contacts page (add + list)
✔ Tasks page (add + list)
✔ requireUser helper extracted

### Version Control
✔ Git initialized
✔ Branch renamed to main
✔ Initial baseline commit created
✔ .obsidian removed from tracking
✔ Clean commit history established

### Documentation System
✔ PROJECT_STATUS.md
✔ ARCHITECTURE.md
✔ DECISIONS.md
✔ ROADMAP.md
✔ Obsidian mirror folder created (Windows)
✔ Sync script created (scripts/sync-docs-to-obsidian.sh)
✔ Git post-commit hook for auto-sync

---

## Current Focus

Milestone 2 – Billing Skeleton
- Create /settings/billing
- Read profiles.plan
- Display current plan
- Add disabled Upgrade button placeholder

---

## Upcoming Milestones

Milestone 2 – Billing Skeleton  
Milestone 3 – Plan Gating  
Milestone 4 – Stripe Integration  
Milestone 5 – CRM Workflow Depth  
Milestone 6 – Boilerplate Hardening  
Milestone 7 – Template & Distribution

---

## Goal

Turn this into a reusable SaaS boilerplate that:
- Can be cloned and deployed in < 30 minutes
- Supports monetization via Stripe
- Enforces plan limits server-side
- Serves as foundation for vertical microapps
