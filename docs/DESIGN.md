# Design Principles & Conventions

## Core Principles

### 1. Mobile-First Always
- Every component must look perfect on **375px** before designing for desktop
- Use Tailwind's mobile-first breakpoints: `sm:` (640px) → `md:` (768px) → `lg:` (1024px)
- Test every feature on a 375px viewport before calling it done

### 2. SEO is Non-Negotiable
- Temple profile pages **must** be server-rendered
- Use `async` server components + `generateMetadata` on all temple pages
- These pages need to rank on Google for temple names — this is how users find Templo

### 3. Cultural Sensitivity
- Community/caste fields are **always optional** — never required
- Never expose community data publicly
- Temple descriptions must be respectful and historically accurate
- Avoid assumptions about practices — temples vary significantly across regions

### 4. Data Integrity Over Speed
- Temples added to the DB must be real and verifiable
- Never show unverified temple data as confirmed fact
- Mark AI-generated or user-contributed content clearly as unverified

### 5. Progressive Enhancement
- Core features (temple discovery, temple profiles) must work **without JavaScript**
- Enhanced features (map, real-time, notifications) layer on top

---

## Naming Conventions

### Files & Folders
| Type | Convention | Example |
|---|---|---|
| React components | PascalCase | `TempleCard.tsx` |
| Pages/layouts | lowercase (Next.js) | `page.tsx`, `layout.tsx` |
| API routes | lowercase | `route.ts` |
| Hooks | camelCase | `useTemples.ts` |
| Utilities | camelCase | `formatDate.ts` |
| Constants | UPPER_SNAKE_CASE | `MAX_TEMPLES_PER_PAGE` |

### Code
| Type | Convention | Example |
|---|---|---|
| React components | PascalCase | `TempleCard` |
| Functions/variables | camelCase | `formatSlug()` |
| Types/interfaces | PascalCase | `TempleWithFestivals` |
| DB models | PascalCase (Prisma) | `FamilyTemple` |
| API response keys | camelCase | `{ templeId, createdAt }` |
| Env variables | UPPER_SNAKE_CASE | `NEXT_PUBLIC_SUPABASE_URL` |

### URLs
- Temple pages: `/temples/[slug]` → e.g. `/temples/arulmigu-meenakshi-amman`
- API routes: `/api/[resource]` → e.g. `/api/temples`, `/api/temples/:id`
- Always use **kebab-case** for URLs

---

## UI Component Rules

- `components/ui/` — shadcn/ui generated components. **Do not edit manually.**
- Always build for smallest screen first, then add `sm:` / `md:` / `lg:` variants
- Use Tailwind utility classes — no custom CSS unless absolutely necessary
