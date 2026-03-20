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
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| ORM | Prisma |
| Database + Auth + Storage | Supabase |
| PWA | @serwist/next |
| Hosting | AWS Amplify |

---

## Getting Started

See [`docs/SETUP.md`](docs/SETUP.md) for full local development setup instructions.

```bash
npm install
npm run dev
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
| [`AGENTS.md`](AGENTS.md) | Instructions for other AI coding agents |

---

## Phase 1 (MVP) Features

- Temple discovery — search by name, location, deity, district
- Temple profile pages (SSR for SEO)
- Authentication via Supabase Auth
- User profile with NRI support
- Family + Kula Deivam linking
- PWA — installable on Android and iOS

---

## License

Private — All rights reserved.
