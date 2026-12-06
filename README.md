# Trupa Absolut — Theatre Troupe Web Platform

A full-stack, bilingual (**RO / EN**) web application built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber** for the youth theatre troupe **Trupa Absolut** (*Casa de Cultură a Studenților Galați*).

Designed as a production-ready showcase for performances, cast & crew, seasonal history, and troupe members, complete with system-aware theming, interactive 3D elements, GDPR consent gating, and an optional PostgreSQL/Drizzle admin backend.

---

## Key Features

### Public Experience & UI/UX
- **Active Repertoire & Dynamic Show Pages (`/`, `/shows/[slug]`)**
  - High-resolution uncropped posters and stage photo galleries with an interactive **Zoom Lightbox** modal (`Escape` / backdrop / close button).
  - **Diacritic-insensitive Cast Search** (`normalize('NFD')`) allowing visitors to filter 20+ cast members by actor name or role without needing Romanian diacritics.
  - **1-Click Share & Add to Google Calendar** integration (prefilled event title, duration, description, and venue for confirmed performances) plus direct Google Maps venue links.
- **Troupe & Leadership Directory (`/echipa`)**
  - Structured portrait grid for **Leadership** (*Președinte*, *Vicepreședinte*, *Secretară*), **Active Members**, and **Former Members** (including theatre university notes and pinned ordering), with individual portrait zoom lightboxes.
- **Season-by-Season History (`/istoric`)**
  - Animated accordion timeline covering `2026-2027`, `2025-2026`, `2024-2025`, `2023-2024`, and troupe origins.
  - **`sessionStorage` state persistence** so returning from a show detail page keeps the previously selected season open.
- **Adaptive Dual Theme (System-Synced)**
  - Automatically follows the visitor's OS/phone preference (`prefers-color-scheme`) with manual override saved in `localStorage`:
    - **Dark Theme:** Obsidian, Crimson & Gold theatrical palette.
    - **Light Theme:** Crisp White & Royal Sapphire Blue palette.
- **Bilingual Support (`RO` / `EN`)**
  - Instant client-side language switching across navigation, show metadata, history timeline, team roles, GDPR preferences, and contact information.
- **Interactive 3D Stage Accents**
  - Procedural 3D Comedy & Tragedy masks built with `@react-three/fiber` and `@react-three/drei`.
- **Navigation Polish**
  - Animated sliding pill indicator in the sticky header (`Navbar`), smooth route fade transitions (`template.tsx`), mobile drawer, and a scroll-triggered **Back to Top** button.

### Security, Privacy & Optional Backend
- **GDPR Cookie Consent (`ConsentProvider`, `CookieBanner`, `/privacy`)**
  - Essential `HttpOnly`, `Secure`, `SameSite=Lax` session cookies separated from non-essential analytics/marketing scripts (`ConditionalTrackingScripts`), which remain blocked until explicit user consent.
- **Security Middleware & Rate Limiting (`src/middleware.ts`, `src/lib/security/`)**
  - IP extraction preferring platform-verified headers, sliding-window rate limiting (in-memory with optional **Upstash Redis** support), and IP ban/audit logging.
- **Optional PostgreSQL + Drizzle ORM & Protected `/admin` Dashboard**
  - Schema (`src/db/schema.ts`), seed script (`src/db/seed.ts`), and `/admin` routes for managing shows, users, and IP security logs when `DATABASE_URL` is configured; gracefully falls back to structured TypeScript data (`src/lib/demo-data.ts`, `src/lib/team-data.ts`) when running without a database.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 15 (App Router), React 19, TypeScript (strict) |
| **Styling & Motion** | Tailwind CSS, CSS Custom Properties, Framer Motion, Lucide React |
| **3D Graphics** | Three.js, `@react-three/fiber`, `@react-three/drei` |
| **Validation & Auth** | Zod, `crypto` session tokens (`HttpOnly` cookies) |
| **Database (Optional)** | PostgreSQL, Drizzle ORM (`drizzle-kit`), `postgres` |
| **Rate Limiting (Optional)** | In-memory store + Upstash Redis REST API |

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Landing page (Hero, Active Repertoire, Manifesto)
│   ├── shows/[slug]/page.tsx     # Dynamic show page (poster, gallery, cast search, calendar)
│   ├── echipa/page.tsx           # Leadership, active members & former members
│   ├── istoric/page.tsx          # Season archive timeline
│   ├── contact/page.tsx          # Venue Maps link, phone numbers & social icons
│   ├── admin/page.tsx            # Protected admin dashboard (DB-backed)
│   ├── login/page.tsx            # Authentication page
│   ├── privacy/page.tsx          # GDPR & cookie policy
│   ├── layout.tsx                # Root layout (Theme, i18n, GDPR, Navbar, Footer)
│   └── template.tsx              # Smooth route transition wrapper
├── components/
│   ├── contact/                  # Social brand icons bar (Facebook, Instagram, TikTok)
│   ├── gdpr/                     # Consent provider, banner & conditional scripts
│   ├── history/                  # Persistent seasons accordion
│   ├── i18n/                     # Language provider & RO/EN context
│   ├── layout/                   # Navbar, Footer, BackToTopButton
│   ├── shows/                    # HeroSection, ShowShowcase, ShowDetailClient, Manifesto
│   ├── theme/                    # System-synced Dark/Light ThemeProvider
│   └── three/                    # 3D Comedy & Tragedy masks canvas
├── db/                           # Drizzle schema, connection & seed script
├── lib/                          # Show data, team data, contact config, i18n, auth & security
└── middleware.ts                 # Request filtering & security headers
```

---

## Getting Started (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server (works immediately in preview/file-backed mode without a database):**
   ```bash
   npm run dev
   ```
   Open <http://localhost:3000>.

3. **Optional — Connect PostgreSQL & `/admin`:**
   Copy `.env.example` to `.env.local`, configure `DATABASE_URL` and `SESSION_SECRET`, then run:
   ```bash
   npm run db:push
   npm run db:seed
   ```

4. **Typecheck & Production Build:**
   ```bash
   npm run typecheck
   npm run build
   ```

---

## Prezentare pe scurt (RO)

Aplicație web completă pentru **Trupa Absolut** (*Casa de Cultură a Studenților Galați*), dezvoltată cu **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion** și **Three.js**. Include repertoriul curent și arhiva pe stagiuni (`/istoric` cu memorarea stagiunii active), pagini individuale de spectacol cu afișe, galerie foto cu Lightbox Zoom, căutare fără diacritice în distribuție, integrare Google Calendar & Maps, secțiunea `/echipa` (conducere, membri actuali, foști membri), temă adaptivă Dark/Light sincronizată cu sistemul dispozitivului, suport bilingv RO/EN și conformitate GDPR.

---

## Kurzübersicht (DE)

Vollständige Webanwendung für die Jugendtheatergruppe **Trupa Absolut** (*Casa de Cultură a Studenților Galați*), entwickelt mit **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** und **Three.js / React Three Fiber**. Die Plattform bietet ein interaktives Repertoire mit Detailseiten zu jeder Inszenierung (Plakate, Fotogalerie mit Zoom-Lightbox, diakritik-unabhängige Besetzungssuche, Google-Kalender- & Google-Maps-Integration), ein Saisonarchiv (`/istoric` mit Sitzungsspeicherung der ausgewählten Spielzeit), eine strukturierte Team-Übersicht (`/echipa` für Leitung, aktive und ehemalige Mitglieder), ein automatisches Dark/Light-Theme nach Systemeinstellung, zweisprachige Unterstützung (RO/EN) sowie DSGVO-konforme Cookie-Verwaltung und optionales PostgreSQL-/Drizzle-Admin-Backend.

---

## Author

**Rian Niculeț** — [GitHub Profile](https://github.com/rian-niculet)
