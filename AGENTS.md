# AGENTS.md — Templo Project Bible

> This file is the single source of truth for AI coding agents (Codex, Cursor, Windsurf, etc.).
> Read this fully before writing any code, creating any files, or making any decisions.
> If something contradicts this file, question it and flag it before proceeding.

---

## Project Summary

**Templo** — Mobile-first PWA for South Indian families to discover ancestral temples (Kula Deivam),
preserve spiritual lineage, and participate in rituals remotely.

**Owner:** Srikanth Baskaran (Solutions Architect, Node.js / React / MySQL background)
**Phase:** Phase 1 MVP (temple discovery + auth + family linking)

---

## Documentation Index

Always read the relevant doc before working on that area:

| Doc | Contents |
|---|---|
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Tech stack decisions, routing, data layer, component structure |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Full Prisma schema, migration commands, privacy rules |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Mobile-first rules, naming conventions, UI guidelines |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Phase 1 scope, what's in/out, future phases |
| [`docs/SETUP.md`](docs/SETUP.md) | Local setup, env vars, scaffold commands |

---

## Non-Negotiable Rules

1. **Temple pages are SSR** — `/temples/[slug]` must use `async` server components + `generateMetadata`
2. **Mobile-first** — 375px first, then `sm:` `md:` `lg:`
3. **No fabricated temples** — only real, verifiable temples in the DB
4. **Community data is private** — never optional in forms, never in public API responses
5. **Feature order** — Schema change → migrate → API route → UI component
6. **PWA** — use `@serwist/next` only. `next-pwa` is abandoned and must not be used
7. **`SUPABASE_SERVICE_ROLE_KEY`** — server-side only. Never in client-side code or `NEXT_PUBLIC_` vars

---

## Testing Requirements

1. **No feature is complete without tests** — at least 80% of core and important functionalities must have passing tests before a feature can be marked as done
2. **Test directory:** `__tests__/` at project root, mirroring the app structure (e.g., `__tests__/api/temples/route.test.ts`)
3. **Test stack:** Vitest + React Testing Library
4. **What must be tested:**
   - All API endpoints (happy path + error cases)
   - All database operations (CRUD + edge cases)
   - Key UI components (rendering + interactions)
   - Auth-protected routes (authenticated vs unauthenticated)
5. **Run tests after every feature** — do not declare work complete until tests pass

---

## Documentation & Integration Rules

1. **Always refer to the latest official documentation** for all packages before writing integration code
2. **Check the installed package version** (`npm ls <package>`) and read docs for that specific version — do not assume APIs from older or newer versions
3. **When a library's API has changed**, adapt to the current API rather than forcing outdated patterns
4. **If you are unsure about an API**, check the package's type definitions (`node_modules/<package>/index.d.ts`) as the source of truth

---

## Developer Preferences

- Be direct — flag bad patterns immediately
- Question decisions if something seems architecturally wrong
- Prefer fast MVP iteration over upfront perfection
- Explain the WHY behind decisions, not just the what
- If there's a better way, say it clearly before implementing
