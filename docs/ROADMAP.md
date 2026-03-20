# Roadmap

## Phase 1 — MVP (Current)

**Goal:** Get a working, deployable product that lets users find temples and link their Kula Deivam.

### In Scope

| Feature | Description |
|---|---|
| Temple Discovery | Search by name, location, deity, district |
| Temple Profile Pages | History, deity, timings, festivals, map — SSR for SEO |
| Authentication | Sign up / sign in via Supabase Auth |
| User Profile | Name, native place, NRI flag |
| Family Linking | Create family, tag Kula Deivam temple |
| PWA Setup | Installable on Android/iOS via @serwist/next |
| SEO | Server-rendered temple pages with proper meta tags |
| Seed Data | 20+ real Tamil Nadu temples |

### Out of Scope for Phase 1

- Donations / payment gateway
- Ritual booking
- Live streaming
- Visual family tree (graph)
- AI-powered Kula Deivam matching
- Push notifications
- Multi-language (English first, Tamil in Phase 2)
- Temple admin portal
- Community features / discussions

---

## Phase 2 — Intelligence & Payments

- AI Kula Deivam matching (Python FastAPI microservice on AWS Lambda)
- Donation system with transparent tracking
- Tamil language support
- Push notifications for festivals and poojas
- Temple admin portal (basic)

---

## Phase 3 — Community & Live

- Ritual booking system
- Live streaming of poojas
- Visual family tree (graph view)
- Community features and discussions
- Supabase Realtime for live pooja participation

---

## Tech Evolution

| Phase | New Tech Added |
|---|---|
| 1 | Next.js, Prisma, Supabase, @serwist/next, AWS Amplify |
| 2 | Python FastAPI, AWS Lambda/App Runner, payment gateway |
| 3 | Supabase Realtime, streaming infrastructure |
