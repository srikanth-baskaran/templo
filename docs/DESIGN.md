# Design System — Templo

This document is the single source of truth for all visual design decisions across Templo. Every page, component, and pattern must follow these standards. If something contradicts this file, this file wins.

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Component Library](#component-library)
6. [Page Templates](#page-templates)
7. [Page-by-Page Specifications](#page-by-page-specifications)
8. [Icons](#icons)
9. [Motion & Transitions](#motion--transitions)
10. [Accessibility](#accessibility)
11. [Naming Conventions](#naming-conventions)

---

## Design Philosophy

### Core Principles

1. **Mobile-first always** — design for 375px first, then `sm:` → `md:` → `lg:`
2. **Warm, cultural, modern** — serif headings (Lora) for emotional warmth, clean sans (Geist) for readability
3. **Breathable layouts** — generous whitespace, no cramped sections
4. **Quiet confidence** — subtle gradients, soft shadows, no flashy animations
5. **SEO is non-negotiable** — temple pages must be server-rendered
6. **Cultural sensitivity** — community/caste data is always optional and never public
7. **Progressive enhancement** — core features work without JS
8. **Data integrity** — never show unverified data as confirmed

### Visual Identity

Templo feels like a quiet morning at a temple — warm stone, soft light, purposeful calm. The design language draws from South Indian temple architecture: warm tones, grounded layouts, and a sense of reverence without being heavy.

---

## Color System

### Brand Colors — Orange & Amber

Use `orange-*` and `amber-*` for brand, accents, and CTAs. **Never use `zinc-*`.**

| Token | Tailwind Class | Usage |
|---|---|---|
| Brand Primary | `orange-600` | Primary buttons, key links, accent text |
| Brand Hover | `orange-700` | Button hover states |
| Brand Light | `orange-500` | Section labels, step indicators |
| Brand Subtle | `orange-200` | Decorative dividers, hover borders |
| Brand Background | `orange-50` | Light section backgrounds, hover fills |
| Warm Accent | `amber-50` | Hero gradients, warm section backgrounds |
| Warm Accent Deep | `amber-500` | Gradient endpoints, warm accents |

### Neutrals — Stone

| Token | Tailwind Class | Usage |
|---|---|---|
| Heading Text | `stone-900` | Page titles, card titles, navbar brand |
| Body Text | `stone-700` | Paragraph text, descriptions |
| Secondary Text | `stone-600` | Subtitles, meta text |
| Tertiary Text | `stone-500` | Step descriptions, muted content |
| Placeholder Text | `stone-400` | Timestamps, fine print, disabled text |
| Light Border | `stone-100` | Card borders, dividers, nav border |
| Light Hover | `stone-200` | Button outlines, input borders |
| Section Background | `stone-50` | Alternating section backgrounds |

### Gradients

| Name | Classes | Usage |
|---|---|---|
| Hero Gradient | `bg-gradient-to-b from-amber-50 via-orange-50 to-white` | Hero sections |
| CTA Gradient | `bg-gradient-to-b from-amber-50 to-orange-50` | Final CTA sections |
| Feature Card | `bg-gradient-to-br from-orange-600 to-amber-500` | Highlighted info cards (white text) |

### Status Colors

| Status | Color | Usage |
|---|---|---|
| Success | `green-600` / `green-50` bg | Verified temples, successful actions |
| Warning | `amber-600` / `amber-50` bg | Unverified data, pending states |
| Error | `red-600` / `red-50` bg | Form errors, failed actions |
| Info | `blue-600` / `blue-50` bg | Informational banners |

### Dark Mode

Dark mode is defined in `globals.css` using CSS custom properties (oklch). Dark mode uses the `.dark` class. Not a Phase 1 priority but the foundation is in place.

---

## Typography

### Font Stack

| Font | Variable | Tailwind Class | Usage |
|---|---|---|---|
| Geist Sans | `--font-geist-sans` | `font-sans` | Body text, UI elements, navigation |
| Geist Mono | `--font-geist-mono` | `font-mono` | Code, technical data |
| Lora | `--font-lora` | `font-heading` | Headings, brand name, emotional text |

### Type Scale

| Element | Mobile | Desktop | Weight | Class |
|---|---|---|---|---|
| Hero H1 | `text-4xl` | `sm:text-6xl` | `font-bold` | `font-heading leading-tight tracking-tight` |
| Page H1 | `text-2xl` | `sm:text-3xl` | `font-bold` | — |
| Section H2 | `text-3xl` | `sm:text-4xl` | `font-bold` | `font-heading` |
| Card Title H3 | `text-base` | — | `font-semibold` | — |
| Section Label | `text-xs` | — | `font-semibold` | `uppercase tracking-widest text-orange-500` |
| Body | `text-base` | — | normal | `leading-relaxed` |
| Small Body | `text-sm` | — | normal | `leading-relaxed` |
| Caption / Fine Print | `text-xs` | — | normal | `text-stone-400` |
| Nav Link | `text-sm` | — | normal | `text-stone-600 hover:text-orange-600` |
| Button Text | `text-sm` | — | `font-semibold` | — |

### Section Label Pattern

Every major section starts with a small orange label above the heading:

```tsx
<p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
  Section Label
</p>
<h2 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
  Section Heading
</h2>
```

---

## Spacing & Layout

### Container Widths

| Context | Max Width | Class |
|---|---|---|
| Navbar / Footer | 80rem (1280px) | `max-w-5xl` |
| Content Pages | 48rem (768px) | `max-w-3xl` |
| Narrow Pages (auth, forms) | 24rem (384px) | `max-w-sm` |
| Wide Listing Pages | 64rem (1024px) | `max-w-5xl` |
| Hero / CTA Text | 42rem (672px) | `max-w-2xl` |

All containers use `mx-auto px-4`.

### Section Spacing

| Context | Padding | Class |
|---|---|---|
| Standard Section | 5rem top/bottom | `py-20 sm:py-28` |
| Hero Section | Extra top, more bottom | `pb-24 pt-20 sm:pb-32 sm:pt-32` |
| Compact Section | 2rem top/bottom | `py-8` |
| Between Section Title and Content | 3rem | `mb-12` |
| Content Page (non-hero) | `py-8 px-4` | Standard inner page padding |

### Grid System

| Layout | Classes |
|---|---|
| 3-column cards | `grid gap-4 sm:grid-cols-3` |
| 2-3 column listing | `grid gap-4 sm:grid-cols-2 lg:grid-cols-3` |
| Stacked mobile, row desktop | `flex flex-col gap-3 sm:flex-row sm:justify-center` |
| Vertical stack | `space-y-6` |

### Card Spacing

| Property | Value |
|---|---|
| Card padding | `px-6 py-7` |
| Card gap in grid | `gap-4` or `gap-5` |
| Inner element spacing | `mb-2` to `mb-5` |

---

## Component Library

### Buttons

#### Primary CTA (Pill)

```tsx
<Link
  href="/path"
  className="inline-flex h-12 items-center justify-center rounded-full bg-orange-600 px-8 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 active:scale-95 transition-transform"
>
  Button Text
</Link>
```

#### Secondary CTA (Pill Outline)

```tsx
<Link
  href="/path"
  className="inline-flex h-12 items-center justify-center rounded-full border border-stone-300 bg-white px-8 text-sm font-medium text-stone-700 hover:bg-stone-50 active:scale-95 transition-transform"
>
  Button Text
</Link>
```

#### Navbar Sign-in Button (Small Pill Outline)

```tsx
<Link
  href="/login"
  className="ml-2 inline-flex h-9 items-center rounded-full border border-stone-200 px-4 text-sm font-medium text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-600"
>
  Sign in
</Link>
```

#### Button Rules

- **Primary actions:** `rounded-full bg-orange-600` (pill shape)
- **Secondary actions:** `rounded-full border border-stone-300 bg-white`
- **All CTA buttons:** height `h-12`, padding `px-8`, `text-sm font-semibold`
- **Hover:** primary → `hover:bg-orange-700`, secondary → `hover:bg-stone-50`
- **Active:** `active:scale-95 transition-transform`
- **shadcn/ui buttons:** Use for form elements, modals, and utility actions (not page CTAs)

### Cards

#### Standard Content Card

```tsx
<div className="rounded-2xl border border-stone-100 bg-white px-6 py-7 transition-all hover:border-orange-200 hover:shadow-md">
  {/* content */}
</div>
```

#### Listing Card (Clickable Link)

```tsx
<Link
  href="/path"
  className="rounded-xl border border-stone-100 bg-white p-5 transition-all hover:border-orange-200 hover:shadow-md"
>
  {/* content */}
</Link>
```

#### Highlight Card (Colored Background)

```tsx
<div className="rounded-2xl bg-amber-50 px-6 py-7 text-center">
  {/* content */}
</div>
```

#### Feature Card (Gradient)

```tsx
<div className="overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 to-amber-500 px-8 py-12 text-center text-white sm:px-14 sm:py-16">
  {/* content — use text-orange-100, text-orange-200 for lighter text */}
</div>
```

#### Card Rules

| Property | Standard | Listing | Highlight | Feature |
|---|---|---|---|---|
| Border Radius | `rounded-2xl` | `rounded-xl` | `rounded-2xl` | `rounded-3xl` |
| Border | `border-stone-100` | `border-stone-100` | none | none |
| Background | `bg-white` | `bg-white` | `bg-amber-50` | gradient |
| Hover Border | `hover:border-orange-200` | `hover:border-orange-200` | — | — |
| Hover Shadow | `hover:shadow-md` | `hover:shadow-md` | — | — |
| Padding | `px-6 py-7` | `p-5` | `px-6 py-7` | `px-8 py-12` |

### Form Inputs

```tsx
<input
  type="text"
  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-colors"
  placeholder="Search temples..."
/>
```

#### Form Rules

- Height: `h-11` for text inputs, `h-12` for primary actions
- Border radius: `rounded-xl`
- Border: `border-stone-200`
- Focus: `focus:border-orange-300 focus:ring-2 focus:ring-orange-100`
- Labels: `text-sm font-medium text-stone-700 mb-1.5`
- Error text: `text-xs text-red-600 mt-1`
- Helper text: `text-xs text-stone-400 mt-1`

### Search Bar

```tsx
<div className="relative">
  <svg className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" .../>
  <input
    type="search"
    className="h-11 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-colors"
    placeholder="Search by name, deity, or district..."
  />
</div>
```

### Badges & Tags

```tsx
{/* Status badge */}
<span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
  Verified
</span>

{/* Category tag */}
<span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700">
  Shiva Temple
</span>
```

### Divider (Decorative)

```tsx
<div className="flex items-center justify-center gap-3 py-2">
  <div className="h-px w-16 bg-orange-200" />
  <svg width="12" height="12" viewBox="0 0 24 24" className="fill-orange-300">
    <path d="M12 2L9.19 8.63L2 9.24L7 13.47L5.82 20.5L12 17L18.18 20.5L17 13.47L22 9.24L14.81 8.63L12 2Z" />
  </svg>
  <div className="h-px w-16 bg-orange-200" />
</div>
```

### Empty States

```tsx
<div className="flex flex-col items-center justify-center py-16 text-center">
  {/* icon */}
  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-400">
    <svg className="h-6 w-6" .../>
  </div>
  <h3 className="text-base font-semibold text-stone-900">No temples found</h3>
  <p className="mt-1 max-w-sm text-sm text-stone-500">
    Try adjusting your search or browse all temples.
  </p>
  <Link href="/temples" className="mt-4 text-sm font-medium text-orange-600 hover:text-orange-700">
    Browse all temples →
  </Link>
</div>
```

---

## Page Templates

### Template A — Landing / Marketing

Used for: **Homepage**, **Final CTA sections**

```
┌─────────────────────────────┐
│ Navbar (sticky)             │
├─────────────────────────────┤
│ Hero (gradient bg)          │
│   label · heading · body    │
│   CTA buttons               │
│   fine print                │
│   decorative arch bottom    │
├─────────────────────────────┤
│ Section (white bg)          │
│   label · heading           │
│   3-col card grid           │
├─────────────────────────────┤
│ Section (stone-50 bg)       │
│   label · heading           │
│   content cards             │
├─────────────────────────────┤
│ CTA Section (gradient bg)   │
│   divider · label · heading │
│   CTA button · fine print   │
├─────────────────────────────┤
│ Footer                      │
└─────────────────────────────┘
```

- Alternating section backgrounds: `white` → `stone-50` → `white` → gradient
- Each section: `px-4 py-20 sm:py-28`
- Content centered with `max-w-3xl mx-auto`

### Template B — Listing Page

Used for: **Temple Discovery**, **Admin Lists**

```
┌─────────────────────────────┐
│ Navbar                      │
├─────────────────────────────┤
│ Page Header                 │
│   heading + description     │
│   search bar + filters      │
├─────────────────────────────┤
│ Results Grid                │
│   2-3 col card grid         │
│   or empty state            │
├─────────────────────────────┤
│ Pagination                  │
├─────────────────────────────┤
│ Footer                      │
└─────────────────────────────┘
```

- Container: `max-w-5xl mx-auto px-4 py-8`
- Header and grid in same container
- Search bar between header and grid

### Template C — Detail / Profile Page

Used for: **Temple Profile**, **User Profile**, **Family Page**

```
┌─────────────────────────────┐
│ Navbar                      │
├─────────────────────────────┤
│ Page Header                 │
│   breadcrumb (optional)     │
│   title + meta              │
├─────────────────────────────┤
│ Content Sections            │
│   stacked vertically        │
│   each with H2 + body       │
├─────────────────────────────┤
│ Related / Actions           │
├─────────────────────────────┤
│ Footer                      │
└─────────────────────────────┘
```

- Container: `max-w-3xl mx-auto px-4 py-8`
- Sections: `space-y-8`
- Each section: H2 heading + content below

### Template D — Auth Page

Used for: **Login**, **Register**

```
┌─────────────────────────────┐
│ Centered vertically         │
│                             │
│   Brand logo                │
│   Heading + subtitle        │
│   Auth form card            │
│   OAuth buttons             │
│   Switch link               │
│                             │
└─────────────────────────────┘
```

- Full height: `min-h-screen`
- Centered: `flex items-center justify-center`
- Card: `max-w-sm w-full`
- No navbar or footer

### Template E — Dashboard

Used for: **User Dashboard**, **Admin Dashboard**

```
┌─────────────────────────────────────┐
│ Navbar                              │
├──────────┬──────────────────────────┤
│ Sidebar  │ Main Content             │
│ (md+)    │                          │
│          │ Stats Cards (2-4 col)    │
│ Nav      │                          │
│ items    │ Content Section          │
│          │                          │
│          │ Table / List             │
├──────────┴──────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

- **Mobile:** No sidebar — use horizontal tabs or hamburger nav
- **Desktop (md+):** Sidebar `w-64` with nav items
- Sidebar: `bg-white border-r border-stone-100`
- Main: `flex-1 px-6 py-8`
- Stats cards: `grid grid-cols-2 gap-4 md:grid-cols-4`

---

## Page-by-Page Specifications

### 1. Homepage (`/`)

**Template:** A (Landing)
**Status:** ✅ Implemented

| Section | Background | Content |
|---|---|---|
| Hero | `gradient from-amber-50 via-orange-50 to-white` | Tamil label, H1 with orange highlight, body text, 2 CTA buttons, fine print, decorative arch |
| The Disconnection | `white` | Label, H2, 3-col generation cards (amber-50 bg), italic quote |
| What is Kula Deivam | `white` | Feature card with orange gradient, Tamil text, 3-stat grid |
| How It Works | `stone-50` | Label, H2, 3 step cards with icons + hover |
| Final CTA | `gradient from-amber-50 to-orange-50` | Divider, label, H2, CTA button, fine print |

### 2. Temple Discovery (`/temples`)

**Template:** B (Listing)
**Status:** 🔨 Needs design upgrade

**Specifications:**
- **Page header:** Label "Explore" + H1 "Discover Temples" + subtitle
- **Search bar:** Full-width search with icon, below header (`mt-6`)
- **Filter chips:** Horizontal scroll row of filter pills (deity, district, state) — `mt-4`
- **Results grid:** `mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3`
- **Temple card design:**
  - `rounded-xl border border-stone-100 bg-white overflow-hidden`
  - Optional image area: `h-40 bg-stone-100` (placeholder if no image)
  - Content area: `p-5`
  - Temple name: `font-semibold text-stone-900`
  - Deity: `text-sm text-orange-600 mt-1`
  - Location: `text-xs text-stone-400 mt-1`
  - Tags row: deity type badges at bottom
  - Hover: `hover:border-orange-200 hover:shadow-md transition-all`
- **Empty state:** Centered icon + text + browse link
- **Pagination:** Simple prev/next at bottom

### 3. Temple Profile (`/temples/[slug]`)

**Template:** C (Detail)
**Status:** 🔨 Needs design upgrade

**Specifications:**
- **Header area:**
  - Optional hero image: `h-48 sm:h-64 rounded-2xl overflow-hidden bg-stone-100` (with gradient overlay for text)
  - Temple name: H1 `font-heading text-2xl font-bold sm:text-3xl`
  - Deity: `text-orange-600 text-sm font-medium mt-1`
  - Location with map pin icon: `text-xs text-stone-400 mt-1`
  - Tags: deity type, verified status badges
- **Content sections** (`space-y-8 mt-8`):
  - Each section: `border-b border-stone-100 pb-8 last:border-0`
  - Section H2: `text-lg font-semibold text-stone-900`
  - Section body: `mt-3 text-sm text-stone-700 leading-relaxed`
- **Sections to include:**
  - About (description)
  - History (if available)
  - Pooja Timings (if available) — in a card with `bg-amber-50 rounded-xl p-5`
  - Festivals — list with date badges
  - Contact — phone/email in a clean layout
  - Location / Map (Phase 1: address text, Phase 2: embedded map)
- **Sidebar (desktop only, md+):**
  - Quick info card: `rounded-xl border border-stone-100 p-5`
  - "Link as Kula Deivam" CTA button
  - Share button

### 4. Login (`/login`)

**Template:** D (Auth)
**Status:** 🔨 Needs design upgrade

**Specifications:**
- Centered layout: `min-h-screen flex items-center justify-center px-4`
- Card: `w-full max-w-sm`
- Brand: Flame icon + "Templo" in `font-heading text-2xl font-bold text-orange-600`
- Subtitle: "Sign in to your account" in `text-sm text-stone-600`
- Form fields:
  - Email input
  - Password input with show/hide toggle
  - "Forgot password?" link in `text-xs text-orange-600`
- Submit button: Full-width primary pill
- Divider: "or continue with"
- OAuth buttons: Google — outline style, full width
- Footer: "Don't have an account? **Sign up**" with link

### 5. Register (`/register`)

**Template:** D (Auth)
**Status:** 🔨 Needs design upgrade

**Specifications:**
- Same layout as Login
- Fields: Full name, Email, Password, Confirm password
- Submit: "Create account" primary pill
- Footer: "Already have an account? **Sign in**"

### 6. Find Kula Deivam (`/ancestral`)

**Template:** C (Detail) with form elements
**Status:** 🔨 Needs design upgrade

**Specifications:**
- **Header:** Label "குல தெய்வம்" + H1 "Find Your Kula Deivam" + description
- **Step-by-step wizard** (Phase 1: static info, Phase 2: AI-powered):
  - Progress indicator: numbered steps with connecting line
  - Step cards with form fields
  - Step 1: Native place (district, village)
  - Step 2: Family details (surname, community — optional)
  - Step 3: Results — matched temples list
- **Phase 1 placeholder:**
  - Info card explaining the feature
  - Manual search link to `/temples`
  - "Coming soon" badge for AI matching

### 7. Family (`/family`)

**Template:** C (Detail)
**Status:** 🔨 Needs design upgrade

**Specifications:**
- **Unauthenticated state:** CTA to sign in with illustration
- **Authenticated - no family:**
  - Empty state with "Create your family" CTA
  - Explanation of what family linking does
- **Authenticated - has family:**
  - Family name card at top with edit
  - Kula Deivam temple card (linked temple with image, link to profile)
  - Family members list
  - "Invite family member" CTA
  - Family settings

### 8. Profile (`/profile`)

**Template:** C (Detail)
**Status:** 🔨 Needs design upgrade

**Specifications:**
- **Unauthenticated state:** CTA to sign in
- **Authenticated:**
  - Avatar + name header
  - Profile info sections in cards:
    - Personal: name, email, native place, NRI flag
    - Spiritual: linked Kula Deivam temple
    - Preferences: notifications, language
  - Edit mode: inline editing with save/cancel
  - "Sign out" at bottom

### 9. User Dashboard (`/dashboard`) — Phase 2

**Template:** E (Dashboard)

**Specifications:**
- Stats cards: temples visited, family members, festivals upcoming
- Recent activity feed
- Quick actions: find temple, invite family
- Upcoming festivals from linked temple

### 10. Admin Dashboard (`/admin`) — Phase 2

**Template:** E (Dashboard)

**Specifications:**
- Sidebar nav: Dashboard, Temples, Users, Reports
- Stats: total temples, total users, pending verifications
- Recent submissions table
- Quick actions: add temple, review submissions

### 11. Admin Temple Management (`/admin/temples`) — Phase 2

**Template:** B (Listing) with admin sidebar

**Specifications:**
- Table view (not cards): name, deity, district, status, actions
- Search + filter bar
- Bulk actions
- Add temple button
- Edit/delete per row

---

## Icons

### Icon System

Use inline SVGs for all icons. Keep them consistent:
- **Size:** `h-5 w-5` (default), `h-4 w-4` (small), `h-6 w-6` (large)
- **Stroke:** `stroke="currentColor" strokeWidth={1.8}` for outline icons
- **Fill:** `fill="currentColor"` for solid icons
- **Color:** Inherit from parent via `text-*` classes

### Standard Icons Used

| Icon | Usage | Style |
|---|---|---|
| Flame/Lamp | Brand logo in navbar | Solid fill, `text-orange-600` |
| Search (circle + line) | Search bars, discovery | Outline stroke |
| People group | Family features | Outline stroke |
| Heart | Preserve/favorite | Outline stroke |
| Star | Decorative divider | Solid fill, `fill-orange-300` |
| Hamburger (3 lines) | Mobile menu open | Outline stroke |
| X (cross) | Mobile menu close | Outline stroke |
| Map pin | Location indicators | Outline stroke |
| Calendar | Festival dates | Outline stroke |
| Phone / Email | Contact info | Outline stroke |

### Icon in Circle Pattern

For step indicators, feature icons:

```tsx
<div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-600 group-hover:bg-orange-100 transition-colors">
  <svg className="h-5 w-5" ... />
</div>
```

---

## Motion & Transitions

### Rules

- Keep it subtle — no bouncing, sliding, or attention-seeking animations
- Respect `prefers-reduced-motion`
- All transitions use `transition-*` Tailwind utilities

### Standard Transitions

| Element | Transition | Class |
|---|---|---|
| Buttons (press) | Scale down | `active:scale-95 transition-transform` |
| Links (color) | Color change | `transition-colors` |
| Cards (hover) | Border + shadow | `transition-all` |
| Icon circles | Background color | `transition-colors` |
| Mobile menu | Instant show/hide | No animation (Phase 1) |

### What NOT to Animate

- Page transitions (let Next.js handle navigation)
- Text content appearing
- Layout shifts
- Skeleton loaders (use static placeholders instead)

---

## Accessibility

### Requirements

- All interactive elements must be keyboard accessible
- Color contrast: minimum 4.5:1 for text, 3:1 for large text
- All images must have `alt` text (temples especially — describe the temple)
- Form inputs must have associated labels
- Buttons must have descriptive text or `aria-label`
- Mobile menu toggle: `aria-label="Toggle menu"`
- Focus states: visible on all interactive elements (handled by shadcn defaults + `focus-visible`)

### Focus Styles

- Form inputs: `focus:border-orange-300 focus:ring-2 focus:ring-orange-100`
- Buttons: shadcn default focus ring (via `focus-visible:border-ring focus-visible:ring-3`)
- Links: browser default or custom underline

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
- Use shadcn/ui components for form elements, dialogs, dropdowns, and utility UI
- Use custom components (following patterns above) for page-level CTAs and branded elements
