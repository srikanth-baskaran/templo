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

## Developer Preferences

- Be direct — flag bad patterns immediately
- Question decisions if something seems architecturally wrong
- Prefer fast MVP iteration over upfront perfection
- Explain the WHY behind decisions, not just the what
- If there's a better way, say it clearly before implementing
