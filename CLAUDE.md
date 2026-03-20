# CLAUDE.md

Read this fully before writing any code. If something contradicts this file, question it and flag it.

## What is Templo?

Mobile-first PWA helping South Indian families reconnect with their ancestral temples (Kula Deivam).
Temple discovery + family spiritual lineage tracking + eventually remote ritual participation.

## Documentation Index

| Doc | Read When |
|---|---|
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Building routes, components, or API routes |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Schema changes, migrations, new models |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Naming conventions, mobile-first rules, UI decisions |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Checking if a feature is in/out of Phase 1 scope |
| [`docs/SETUP.md`](docs/SETUP.md) | First-time setup and environment |

## Stack (Final — Do Not Change Without Discussion)

```
Next.js 14 App Router + TypeScript
Tailwind CSS + shadcn/ui
Prisma → Supabase (PostgreSQL)
Supabase Auth + Supabase Storage
@serwist/next  ← PWA — do NOT use next-pwa (abandoned)
AWS Amplify    ← Hosting
Python FastAPI ← Phase 2 only (AI microservice)
```

## Hard Rules

- **Temple pages MUST be server-rendered** — use `async` server components + `generateMetadata`
- **Mobile-first always** — design for 375px first, then `sm:` `md:` `lg:`
- **Never fabricate temple data** — only real, verifiable temples in the DB
- **Never expose community/caste data publicly** — always optional, always private
- **Feature workflow:** Schema → `prisma migrate dev` → API route → UI component
- **Do not use `next-pwa`** — use `@serwist/next`
- **`SUPABASE_SERVICE_ROLE_KEY` is server-only** — never expose to the client

## Developer Style

- Be bold — flag bad patterns, question decisions if something seems wrong
- Prefer fast MVP iteration over perfect architecture upfront
- Explain WHY, not just what
- If there's a better way, say it clearly

## Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=       # server-only
DATABASE_URL=                    # Supabase PostgreSQL
NEXT_PUBLIC_APP_URL=
```
