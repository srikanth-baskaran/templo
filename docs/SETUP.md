# Local Development Setup

## Prerequisites

- Node.js 18+ (`node -v`)
- npm 9+ (`npm -v`)
- Git (`git -v`)
- A Supabase account (free) — https://supabase.com
- Claude Code CLI — `npm install -g @anthropic-ai/claude-code`

---

## Step 1 — Scaffold the Next.js Project

Run this inside the `templo/` directory:

```bash
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --import-alias "@/*"
```

> Say **Yes** to all defaults. This sets up Next.js 14 with App Router, TypeScript, and Tailwind.

---

## Step 2 — Install Project Dependencies

```bash
# Prisma ORM
npm install prisma @prisma/client
npx prisma init

# Supabase client
npm install @supabase/supabase-js @supabase/ssr

# PWA (use serwist — NOT next-pwa)
npm install @serwist/next serwist

# shadcn/ui (run the init command, then add components as needed)
npx shadcn@latest init
```

---

## Step 3 — Set Up Supabase

1. Go to https://supabase.com → Create a new project
2. Get your project credentials from **Settings → API**:
   - `Project URL`
   - `anon key`
   - `service_role key`
3. Get your DB connection string from **Settings → Database → Connection string → URI**

---

## Step 4 — Create Environment File

Create `.env.local` in the project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # NEVER expose to client

# Prisma (Supabase PostgreSQL)
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> Add `.env.local` to `.gitignore` — never commit secrets.

---

## Step 5 — Set Up Prisma Schema

Copy the schema from `docs/DATABASE.md` into `prisma/schema.prisma`, then run:

```bash
# Create and apply migration
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Seed the database (after writing seed.ts)
npx ts-node prisma/seed.ts
```

---

## Step 6 — Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

---

## Common Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # Lint check

npx prisma migrate dev --name <name>   # New migration
npx prisma generate                    # Regenerate Prisma client
npx prisma studio                      # Visual DB explorer
npx ts-node prisma/seed.ts             # Seed data
```

---

## Folder Structure Reference

See `docs/ARCHITECTURE.md` for the full folder structure.
