# CRM Boilerplate – Architecture

## Stack

Frontend:
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS

Backend:
- Supabase (Auth + Postgres + RLS)
- Server Actions for writes

Environment:
- Windows 10
- WSL2 Ubuntu 24.04
- Node via nvm
- Docker available (not required for dev)

---

## Auth Flow

Client:
- Signup page
- Login page

Server:
- Supabase SSR client
- middleware.ts enforces protected routes
- requireUser() helper centralizes auth guard

---

## Data Model (Single User V1)

profiles
contacts
interactions
tasks
subscriptions (planned for Stripe)

All tables:
- user_id foreign key
- RLS enabled
- Policy: auth.uid() = user_id

---

## App Structure

src/
  app/
    login/
    signup/
    auth/
    (app)/
      dashboard/
      contacts/
      tasks/
      settings/

lib/
  supabase/
    client.ts
    server.ts
  auth/
    requireUser.ts

---

## Security Model

- RLS enforced at DB level
- No direct client writes
- All inserts via server actions
- Auth required for all app routes
