# Code Review Findings

**Date:** 2026-03-20
**Scope:** Full codebase review after initial setup by Claude

---

## Fixed Issues

These were found and resolved during the review session.

| # | Issue | Severity | Fix Applied |
|---|---|---|---|
| 1 | No test infrastructure — Vitest + RTL not installed, zero tests | Critical | Installed Vitest + RTL + jsdom, created `vitest.config.ts`, wrote 20 tests across 4 files |
| 2 | No error handling in API routes (`/api/temples`, `/api/temples/[id]`) | Critical | Added try/catch with 500 responses and `console.error` logging |
| 3 | `DATABASE_URL!` non-null assertion with no validation in `lib/prisma.ts` | Critical | Added explicit check with clear error message before using the value |
| 4 | Unused Phase 2/3 models (`Donation`, `Booking`) in Prisma schema | Critical | Removed — will add back when Phase 2 starts |
| 5 | PWA icons missing — `manifest.json` referenced files that didn't exist | Critical | Created SVG icons, updated manifest to reference them |
| 6 | Unused `dim` property in home page Disconnection cards | High | Removed dead property |
| 7 | Navbar desktop nav missing Profile link (mobile had it) | High | Added Profile link to desktop nav for consistency |
| 8 | `prisma` CLI in production dependencies | High | Moved to devDependencies |
| 9 | `shadcn` CLI in production dependencies | Medium | Moved to devDependencies |
| 10 | Unused `lucide-react` package installed | Medium | Removed from dependencies |
| 11 | Leftover `create-next-app` boilerplate SVGs in `public/` | High | Deleted `next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg` |
| 12 | Inconsistent color palette — some pages used `zinc-*`, others `stone-*` | High | Unified all 7 files to `stone-*` |
| 13 | Lora font config had unnecessary `weight` array (it's a variable font) | Medium | Removed — variable fonts load all weights automatically |
| 14 | CLAUDE.md was outdated — didn't reflect test stack, font system, color rules | High | Rewrote with current stack, fonts, colors, test coverage table |
| 15 | `tsconfig.json` missing `"webworker"` in lib — `sw.ts` wouldn't compile | High | Added `"webworker"` to lib array |

---

## Open Issues (To Be Tackled)

### High Priority

#### 1. Auth UI not wired up
- **Files:** `app/(auth)/login/page.tsx`, `app/(auth)/register/page.tsx`
- **Status:** Placeholder text only — "Authentication UI coming soon"
- **What's needed:** Supabase Auth forms (email/password at minimum), error handling, redirect after login
- **Depends on:** Supabase project being configured with auth providers
- **Phase 1 scope:** Yes — auth is in Phase 1 MVP

#### 2. Family page is a placeholder
- **File:** `app/(main)/family/page.tsx`
- **Status:** Shows "Sign in to manage your family and Kula Deivam"
- **What's needed:** Create family form, list families, invite members, link Kula Deivam temple
- **Depends on:** Auth being functional
- **Phase 1 scope:** Yes — family linking is core MVP

#### 3. Profile page is a placeholder
- **File:** `app/(main)/profile/page.tsx`
- **Status:** Shows "Sign in to view your profile"
- **What's needed:** Display/edit user profile (name, native place, district, NRI flag), avatar upload
- **Depends on:** Auth being functional
- **Phase 1 scope:** Yes

#### 4. Family API is a stub
- **File:** `app/api/family/route.ts`
- **Status:** Returns `{ message: "Family API — coming soon" }`
- **What's needed:** CRUD for families, member management, Kula Deivam linking
- **Depends on:** Auth + Family page UI

#### 5. No `loading.tsx` or `error.tsx` for temple pages
- **Files needed:** `app/(main)/temples/loading.tsx`, `app/(main)/temples/[slug]/loading.tsx`, `app/(main)/temples/[slug]/error.tsx`
- **Why:** Temple pages do DB queries — users see a blank screen while loading, and raw errors on failure
- **Impact:** Poor UX on slow connections

#### 6. Schema migration needed after Donation/Booking removal
- **What:** `Donation` and `Booking` models were removed from `prisma/schema.prisma`
- **Action:** Run `npx prisma migrate dev --name remove-phase2-models` when DB is connected
- **Risk:** If production DB already has these tables, migration will drop them (they should be empty)

### Medium Priority

#### 7. `tsconfig.json` — `"webworker"` lib is global
- **Issue:** Adding `"webworker"` to the main tsconfig means `ServiceWorkerGlobalScope` and `WorkerGlobalScope` types are available in all files, not just `sw.ts`
- **Better approach:** Create a `tsconfig.worker.json` that extends the main config and adds `"webworker"`, then reference it only for the SW file
- **Risk:** Low — works fine, but could cause subtle type shadowing issues later

#### 8. Temple discovery page has no search UI
- **File:** `app/(main)/temples/page.tsx`
- **Status:** Shows a static grid of up to 50 temples, no search/filter form
- **What's needed:** Search bar + filters (district, deity) that call `/api/temples?q=...`
- **Note:** The API already supports `q`, `district`, `deity` params — just needs a UI

#### 9. No pagination on temples page
- **File:** `app/(main)/temples/page.tsx`
- **Status:** `take: 50` hardcoded — no way to see more
- **What's needed:** Cursor-based or offset pagination, "Load more" or page numbers

#### 10. Ancestral page is a placeholder
- **File:** `app/(main)/ancestral/page.tsx`
- **Status:** "This feature is coming soon. In Phase 2, AI will help match..."
- **Note:** AI matching is Phase 2, but a basic manual flow (select native place → show nearby temples) could work for Phase 1

### Low Priority

#### 11. No environment variable validation at app startup
- **Issue:** If `.env.local` is missing keys, the app crashes at runtime with unhelpful errors
- **Better approach:** Add a validation step (e.g., `zod` schema) that checks all required env vars at startup and fails fast with clear messages
- **Where:** Could be a `lib/env.ts` that's imported in `layout.tsx`

#### 12. Middleware runs on every request including API routes
- **File:** `middleware.ts`
- **Issue:** The matcher pattern `/((?!_next/static|...).*)/` runs Supabase session refresh on every request including public API routes and static pages
- **Impact:** Adds latency to every request (Supabase `getUser()` call)
- **Better:** Narrow the matcher to only auth-protected routes

#### 13. No SEO meta for non-temple pages
- **Issue:** Home page, ancestral page, family page use basic metadata
- **What's needed:** Open Graph tags, Twitter cards, structured data (JSON-LD) for temple pages
- **Impact:** Better sharing on social media, richer Google results

---

## Architecture Notes (No Action Needed)

These are observations, not issues.

- **Prisma singleton pattern** (`lib/prisma.ts`) is correct — prevents connection pool exhaustion in dev
- **Supabase middleware pattern** (`lib/supabase/middleware.ts`) follows official Supabase docs
- **Server component usage** is correct — home page and temple pages are pure server components with zero client JS
- **Seed data** (`prisma/seed.ts`) is idempotent via `upsert` — safe to re-run
- **shadcn/ui button** uses `@base-ui/react` which is the correct Base Nova style dependency
- **PWA setup** with `@serwist/next` follows the recommended pattern
