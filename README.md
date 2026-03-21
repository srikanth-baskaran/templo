# Templo

> Helping South Indian families reconnect with their ancestral temples (Kula Deivam).

Templo is a mobile-first Progressive Web App (PWA) that lets families discover temples, preserve their spiritual lineage, and eventually participate in rituals remotely.

---

## The Problem

- Millions of South Indian families don't know their Kula Deivam temple
- No centralized, reliable source of information for small or native temples
- Festival and pooja updates are missed
- Family spiritual traditions are fading across generations — especially for city-dwelling families, NRIs, and younger generations

## The Vision

Templo becomes the default spiritual platform for South Indians — a combination of identity, tradition, and infrastructure. Not just a temple app, but a living digital record of family spiritual heritage.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui (Base Nova style) |
| ORM | Prisma 7 (via `@prisma/adapter-pg`) |
| Database + Auth + Storage | Supabase (PostgreSQL) |
| PWA | `@serwist/next` |
| Hosting | AWS Amplify |
| Testing | Vitest + React Testing Library |

### Fonts

- **Geist Sans** — body text (`font-sans`)
- **Geist Mono** — code (`font-mono`)
- **Lora** — headings (`font-heading`) — serif for cultural warmth

### Colors

- `stone-*` for text and neutral backgrounds
- `orange-*` / `amber-*` for brand, accents, and CTAs

---

## Getting Started

See [`docs/SETUP.md`](docs/SETUP.md) for full local development setup instructions.

```bash
npm install
npm run dev
```

### Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=       # server-only
DATABASE_URL=                    # Supabase PostgreSQL
NEXT_PUBLIC_APP_URL=
```

---

## Documentation

| File | Description |
|---|---|
| [`docs/SETUP.md`](docs/SETUP.md) | Local setup and installation guide |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Tech stack, routing, components |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Prisma schema and DB decisions |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Design principles and naming conventions |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Phase roadmap and scope |
| [`CLAUDE.md`](CLAUDE.md) | Instructions for Claude Code AI agent |

---

## Phase 1 (MVP) Features

- Temple discovery — search by name, location, deity, district
- Temple profile pages (SSR for SEO)
- Authentication via Supabase Auth
- User profile with NRI support
- Family + Kula Deivam linking
- PWA — installable on Android and iOS

## Roadmap

| Phase | Focus |
|---|---|
| **Phase 1 (current)** | Temple discovery, family Kula Deivam linking, PWA, SSR SEO |
| **Phase 2** | AI Kula Deivam matching, donations, Tamil language, push notifications |
| **Phase 3** | Ritual booking, live streaming, visual family tree, community features |

See [`docs/ROADMAP.md`](docs/ROADMAP.md) for full details.

---

## Testing

```bash
npm test           # single run
npm run test:watch # watch mode
```

Tests live in `__tests__/` mirroring the app structure. All features require tests before being considered done.

---

## License

Private — All rights reserved.
