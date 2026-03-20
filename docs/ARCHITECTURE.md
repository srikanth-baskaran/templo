# Architecture

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript | SSR for SEO on temple pages |
| Styling | Tailwind CSS + shadcn/ui | Mobile-first, rapid UI dev |
| ORM | Prisma (PostgreSQL dialect) | Type-safe queries, easy migrations |
| Database | Supabase (PostgreSQL) | DB + Auth + Storage in one free tier |
| Auth | Supabase Auth | Built-in, links via `User.supabaseId` |
| Storage | Supabase Storage | Temple photos, user uploads |
| PWA | @serwist/next | Actively maintained — do NOT use `next-pwa` (abandoned) |
| Hosting | AWS Amplify | Owner studying AWS SAA; no Vercel commercial use on free tier |
| AI (Phase 2) | Python FastAPI on AWS Lambda/App Runner | Kula Deivam matching — separate microservice |

---

## Routing

```
app/
├── (auth)/          → Login/register — no layout
│   ├── login/
│   └── register/
├── (main)/          → Authenticated pages — shared nav + footer
│   ├── layout.tsx
│   ├── page.tsx             → Homepage
│   ├── temples/
│   │   ├── page.tsx         → Temple discovery / search
│   │   └── [slug]/
│   │       └── page.tsx     → Temple profile (SSR — required for SEO)
│   ├── ancestral/
│   │   └── page.tsx         → Find Kula Deivam flow
│   ├── family/
│   │   └── page.tsx         → Family linking
│   └── profile/
│       └── page.tsx
└── api/
    ├── temples/route.ts     → GET /api/temples
    ├── temples/[id]/route.ts
    └── family/route.ts
```

> **Rule:** Temple profile pages (`/temples/[slug]`) MUST be server-rendered using `async` server components + `generateMetadata`. These pages must rank on Google.

---

## Data Layer

| File | Purpose |
|---|---|
| `lib/supabase/client.ts` | Browser-side Supabase client |
| `lib/supabase/server.ts` | Server-side Supabase client (API routes, server components) |
| `lib/prisma.ts` | Prisma client singleton — use this for ALL DB queries |
| `lib/auth.ts` | Auth helpers |
| `lib/utils.ts` | General utilities (`cn`, formatters, etc.) |

---

## Component Structure

```
components/
├── ui/          → shadcn/ui generated — DO NOT edit manually
├── temples/     → Temple-specific (TempleCard, TempleGrid, TempleHeader, FestivalCalendar)
├── family/      → Family/lineage (FamilyTree, KulaDeivaLink)
├── shared/      → Reusable across features (Navbar, Footer, SearchBar, MapView)
└── forms/       → Form components (TempleSearchForm, AncestralFinderForm)
```

---

## Feature Workflow (always follow this order)

1. Schema change in `prisma/schema.prisma`
2. `npx prisma migrate dev --name <feature>`
3. Update `prisma/seed.ts` if new entities added
4. Build API route (`app/api/...`)
5. Build UI component
6. Test on 375px mobile viewport before calling it done
