# CLAUDE.md — Trupa Absolut Architecture Plan

> **Project**: **Trupa Absolut** — Full-Stack Theater Web Application with Interactive 3D Artistic Experiences  
> **Status**: Architecture & Planning Phase (No application code written yet)  
> **Target Stack**: Next.js (App Router) · TypeScript (strict) · Tailwind CSS · Three.js / React Three Fiber · PostgreSQL (Supabase) · Stripe · Upstash Redis (Rate Limiting & IP Cache)

---

## 0. High-Level System Architecture & Artistic Vision

**Trupa Absolut** combines an expressive **Red & Gold** theatrical web aesthetic—accented with custom procedural **3D theater masks** and stage-inspired animations—with a hardened e-commerce ticketing platform and real-time security operations dashboard.

### Artistic Direction, Colors & 3D Accents (Confirmed)
- **Color Palette (Red & Gold Mix)**:
  - **Velvet Crimson / Deep Burgundy** (`#4A040E`, `#7F1D1D`, `#B91C1C`) for stage backdrops, hero gradients, and dramatic depth.
  - **Obsidian Charcoal** (`#090506`, `#140A0C`) for high-contrast theatrical framing and readable dark surfaces.
  - **Burnished & Metallic Gold** (`#D4AF37`, `#F3D37A`, `#9A7B2C`) for typography highlights, borders, foil shimmer effects, and 3D rim lighting.
  - **Warm Ivory** (`#FAF3E8`) for crisp body copy contrast.
- **Procedural 3D Theater Masks (Visual Accents)**:
  - Built directly in Three.js / React Three Fiber (no external `.glb` files required) using sculpted procedural geometry (`ExtrudeGeometry` / `LatheGeometry` / parametric curves with bevels and eye/mouth cutouts) representing stylized **Comedy & Tragedy** masks.
  - Rendered with physically-based metallic gold & lacquered crimson materials (`MeshStandardMaterial` / `MeshPhysicalMaterial` with clearcoat, subtle env reflections, and warm golden rim/spotlight).
  - Used strictly as **lightweight visual accents** (hero corner emblem, section dividers, floating subtle parallax accents) so core content and ticketing remain fast and unobstructed.
- **Animations & Motion**:
  - Continuous gentle floating & breathing rotation on the 3D masks + subtle cursor-tracking tilt.
  - Theatrical UI animations via Framer Motion / CSS keyframes: velvet curtain-style hero reveals, golden shimmer borders, staggered show-card entrances, and micro-interactions.
  - Full `prefers-reduced-motion` support and static SVG/poster fallbacks if WebGL is unavailable.

### Core Stack Choices
| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router, React Server Components) | Unified SSR/RSC, Route Handlers, Server Actions, Edge/Node Middleware |
| **Language** | TypeScript (`strict: true`) + Zod | End-to-end type safety and runtime boundary validation |
| **Styling** | Tailwind CSS + CSS Variables | Custom Red & Gold design tokens, responsive layout |
| **3D & Motion** | Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion | Procedural 3D theater masks, dynamic spotlights, theatrical page/scroll animations |
| **Database** | PostgreSQL (Supabase) + Drizzle ORM (or Prisma) | Relational integrity for ticketing/orders, row-level security, migrations |
| **Payments** | Stripe Checkout + Signed Webhooks | PCI-compliant payment flow with server-authoritative fulfillment |
| **Security Cache** | Upstash Redis (or PostgreSQL fallback) | Sub-millisecond sliding-window rate limits & IP ban list lookup |

### 3D Performance Strategy
- Keep procedural mask geometry low-to-medium poly with instanced/reused materials and clamped `dpr={[1, 2]}`.
- Lazy-load `<Canvas>` with `next/dynamic(..., { ssr: false })` and `Suspense` fallbacks so SSR and LCP stay fast.

---

## 1. Database & Authentication (RBAC & Secure Session Management)

### 1.1 Relational Schema Overview (PostgreSQL)

1. **`users`**
   - `id` (`uuid`, PK)
   - `email` (`text`, unique, indexed, lowercase-normalized)
   - `password_hash` (`text`, Argon2id — or delegated to Supabase Auth)
   - `full_name` (`text`)
   - `role` (`enum: 'USER' | 'ADMIN'`, default `'USER'`)
   - `is_active` (`boolean`, default `true` — soft suspension)
   - `last_login_at` (`timestamptz`), `last_login_ip` (`inet`)
   - `created_at`, `updated_at` (`timestamptz`)

2. **`sessions`** (Server-Side Session Store)
   - `id` (`text`, PK — SHA-256 hash of the opaque 256-bit cookie token)
   - `user_id` (`uuid`, FK -> `users.id`, `ON DELETE CASCADE`)
   - `ip_address` (`inet`), `user_agent` (`text`)
   - `expires_at` (`timestamptz`), `revoked_at` (`timestamptz`, nullable)
   - `created_at` (`timestamptz`)
   - *Why server-stored sessions?* Allows instant session revocation when an Admin suspends a user, demotes privileges, or detects suspicious IP activity.

3. **Theater & Ticketing Domain**
   - **`shows`**: `id`, `slug`, `title`, `synopsis`, `director`, `duration_minutes`, `model_url` (3D asset), `theme_palette` (JSONB for per-show artistic colors/lighting), `is_published`.
   - **`performances`**: `id`, `show_id` (FK), `starts_at` (`timestamptz`), `venue_name`, `total_capacity`, `status` (`'SCHEDULED' | 'SOLD_OUT' | 'CANCELLED'`).
   - **`ticket_tiers`**: `id`, `performance_id` (FK), `name` (e.g., VIP / Standard / Balcony), `price_cents` (`integer`), `currency` (`varchar(3)`), `quota`, `sold_count` (or individual **`seats`** table if assigned seating is chosen).
   - **`orders`**: `id` (`uuid`, PK), `user_id` (FK, nullable for guest checkout if enabled), `customer_email`, `stripe_checkout_session_id` (unique), `stripe_payment_intent_id`, `amount_total_cents`, `currency`, `status` (`'PENDING' | 'PAID' | 'FAILED' | 'EXPIRED' | 'REFUNDED'`), `client_ip` (`inet`), `created_at`, `paid_at`.
   - **`tickets`**: `id` (`uuid`), `order_id` (FK), `performance_id` (FK), `tier_id` (FK), `qr_token` (unique signed/random token), `checked_in_at` (`timestamptz`, nullable).
   - **`stripe_events`**: `id` (`text`, PK — Stripe `evt_...` ID for strict webhook idempotency), `type`, `processed_at`.

4. **Security & Compliance Tables**
   - **`ip_activity_logs`**: `id` (`bigserial`), `ip_address` (`inet`, indexed), `user_id` (FK, nullable), `method`, `path`, `status_code`, `event_type` (`'PAGE_VIEW' | 'AUTH_SUCCESS' | 'AUTH_FAIL' | 'RATE_LIMITED' | 'BANNED_HIT' | 'ADMIN_ACTION' | 'CHECKOUT'`), `user_agent`, `metadata` (`jsonb`), `created_at` (`timestamptz`, indexed).
   - **`ip_bans`**: `id` (`uuid`), `ip_or_cidr` (`cidr`, unique), `reason` (`text`), `banned_by` (`uuid`, FK -> `users.id`), `expires_at` (`timestamptz`, nullable for permanent), `is_active` (`boolean`), `created_at`.
   - **`admin_audit_logs`**: `id` (`bigserial`), `admin_id` (FK), `action`, `target_type`, `target_id`, `details` (`jsonb`), `ip_address` (`inet`), `created_at`.

### 1.2 Authentication & Authorization Flow
- **Password Hashing**: Argon2id with per-user cryptographic salt (or Supabase Auth SSR with `@supabase/ssr`).
- **Session Lifecycle**:
  - Login issues a 256-bit cryptographically random token; only `SHA-256(token)` is persisted in `sessions`.
  - Sliding expiration refresh when `< 50%` of TTL remains, with absolute max lifetime.
  - Password/role changes invalidate all other active sessions for that user.
- **Defense-in-Depth RBAC**:
  1. `middleware.ts`: Rejects unauthenticated requests to `/account/**` and `/admin/**` early.
  2. Server Components / Route Handlers / Server Actions: Every privileged handler calls `requireUser()` or `requireAdmin()`, which verifies the hashed cookie token in PostgreSQL, checks `user.is_active === true`, and asserts `user.role === 'ADMIN'`.
  3. PostgreSQL RLS: Enabled on all public-schema tables so accidental anon/client queries cannot read `users`, `orders`, `ip_activity_logs`, or `ip_bans`. Admin/webhook server operations execute exclusively inside server-only modules (`import 'server-only'`).

---

## 2. Admin Dashboard (`/admin`)

### 2.1 Route Protection & Hardening
- All routes under `/admin` and `/api/admin/**` enforce `requireAdmin()`.
- Non-admin users receive `403` / `404` (or redirect to `/`) before any admin data or UI chunk renders.
- Every Admin mutation (role change, user suspension, IP ban/unban, refund) writes an immutable record to `admin_audit_logs`.

### 2.2 Dashboard Modules
1. **Overview & Metrics**
   - Ticket sales revenue, conversion funnel, upcoming performance capacity, and live security alerts (spikes in failed logins / rate-limit hits).
2. **User Management (`/admin/users`)**
   - Search and filter users by email, role, status, or last IP.
   - Actions:
     - Promote/demote role (`USER` <-> `ADMIN`) with safeguard preventing removal/demotion of the last active Admin.
     - Suspend / reactivate user account (`is_active`).
     - Force-revoke all active sessions for a user.
3. **Transaction & Ticket Logs (`/admin/transactions`)**
   - Paginated ledger of all `orders` joined with `shows`, `performances`, and `tickets`.
   - Displays Stripe `checkout_session_id`, `payment_intent_id`, status (`PENDING`, `PAID`, `FAILED`, `REFUNDED`), amount, buyer email, and originating IP.
   - Inspect webhook verification history, trigger server-side Stripe refunds, and export filtered logs (CSV).
4. **IP Activity & Ban Management (`/admin/security`)**
   - Real-time stream of `ip_activity_logs` filterable by `ip_address`, `event_type`, `path`, and time window.
   - Aggregated threat view: top IPs by failed logins (`AUTH_FAIL`) or rate-limit violations (`RATE_LIMITED`).
   - **One-Click IP Ban / Unban**: Ban a single IP or CIDR range with mandatory `reason` and optional `expires_at` (e.g., 1h, 24h, 7d, Permanent).
5. **Show & 3D Scene Catalog (`/admin/shows`)**
   - Manage theater productions, performance dates, ticket tiers/quotas, and artistic color palette / 3D model configuration.

---

## 3. Security, IP Tracking, Rate Limiting & IP Banning

### 3.1 Accurate Client IP Resolution
- Never blindly trust raw `X-Forwarded-For` headers (clients can spoof leftmost entries).
- Extract IP via a single trusted helper (`getClientIp(req)`) configured for the deployment platform (e.g., Vercel's `x-vercel-forwarded-for` / `req.ip`, Cloudflare's `CF-Connecting-IP`, or the rightmost untrusted hop behind a known proxy count). Normalize IPv6-mapped IPv4 (`::ffff:1.2.3.4` -> `1.2.3.4`).

### 3.2 Edge / Middleware Security Pipeline (`middleware.ts`)
Incoming requests pass through ordered security gates:
1. **Webhook Fast-Path**: `/api/webhooks/stripe` bypasses user-auth and standard rate limits (secured strictly by Stripe's cryptographic HMAC signature).
2. **IP Ban Gate**:
   - Check client IP against an ultra-fast cache (Upstash Redis `SET` / key with TTL, synced on every Admin ban/unban mutation, backed by `ip_bans` in PostgreSQL).
   - Banned IPs immediately receive `403 Forbidden` (minimal body, logged asynchronously as `BANNED_HIT`).
3. **Tiered Rate Limiting (Sliding Window)**:
   - **Auth Endpoints** (`/api/auth/login`, `/api/auth/register`, `/api/auth/forgot-password`): Strict limit (e.g., `5 requests / 15 min` per `IP` + `10 / 15 min` per `IP+email`), returning `429 Too Many Requests` with `Retry-After`.
   - **Checkout / Mutations** (`/api/checkout`, `/api/tickets/**`): Medium limit (e.g., `15 requests / min` per `IP`).
   - **General Pages & Public APIs**: Generous limit (e.g., `120 requests / min` per `IP`) to mitigate scraping and L7 floods without hurting legitimate visitors.
4. **Security Response Headers**:
   - Strict `Content-Security-Policy` (nonce/hash-based, scoped to self, Stripe domains, and WebGL blob/worker needs for Three.js), `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.

### 3.3 Visitor & Auth IP Logging
- **Auth & Security Events**: Logged synchronously/reliably into `ip_activity_logs` (`AUTH_SUCCESS`, `AUTH_FAIL`, `RATE_LIMITED`, `ADMIN_ACTION`, `CHECKOUT`).
- **Visitor Page Traffic**: Logged asynchronously (via Next.js `after()` or background batching) to avoid adding latency to SSR/3D page loads.
- **GDPR Balance**: Security/fraud IP logs operate under GDPR *Legitimate Interest* with strict retention limits (e.g., 30–90 days auto-cleanup for routine traffic; retained longer only for active bans or financial fraud records).

---

## 4. Transactions & Stripe Integration

### 4.1 Zero-Trust Checkout Flow
Client-side redirects or URL parameters (`?payment=success`) are **never** treated as proof of payment.

```
[Client] --(performanceId, tierId, qty)--> [POST /api/checkout]
   |-- 1. Validate input (Zod) + Rate-Limit + Auth/Guest check
   |-- 2. DB Transaction: Read authoritative price & check remaining quota
   |-- 3. Reserve quota / create Order (status = 'PENDING')
   |-- 4. Create Stripe Checkout Session (metadata: { orderId })
   '-- 5. Return Stripe hosted checkout URL to client

[Stripe] --(checkout.session.completed)--> [POST /api/webhooks/stripe]
   |-- 1. Read raw body + verify `stripe-signature` using STRIPE_WEBHOOK_SECRET
   |-- 2. Idempotency check: INSERT event.id INTO stripe_events (ignore duplicates)
   |-- 3. Verify amount_total & currency match DB Order
   |-- 4. DB Transaction: Order -> 'PAID', issue Ticket rows w/ QR tokens
   '-- 5. Dispatch confirmation email w/ tickets (async)
```

### 4.2 Edge Cases & Safeguards
- **Inventory Race Conditions**: Use atomic SQL conditional updates (`UPDATE ticket_tiers SET sold_count = sold_count + $qty WHERE id = $id AND sold_count + $qty <= quota`) or row-level locks (`SELECT ... FOR UPDATE`) to prevent overselling.
- **Abandoned Checkouts**: Set Stripe Checkout `expires_at` (e.g., 30 minutes) and listen to `checkout.session.expired` to release held ticket reservations back to inventory.
- **Refunds & Disputes**: Handle `charge.refunded` and `charge.dispute.created` webhooks to transition `orders.status = 'REFUNDED'` and automatically invalidate associated `tickets.qr_token`s.
- **Success Page UX**: `/checkout/success?session_id=...` only reads the order status from the server DB. If the webhook is still in flight, it displays a brief polling/refresh state until `orders.status === 'PAID'`.

---

## 5. Cookies & GDPR Compliance

### 5.1 Authentication Cookie Security Attributes
All session cookies use strict flags:
- `HttpOnly: true` — Blocks JavaScript (`document.cookie`) access, protecting against XSS session theft.
- `Secure: true` — Transmitted exclusively over HTTPS (enabled automatically in production; local HTTP dev handled cleanly).
- `SameSite: 'lax'` (and `'strict'` for sensitive admin elevation cookies) — Mitigates CSRF while allowing top-level navigation returns from Stripe Checkout.
- `Path: '/'` and `__Host-` cookie name prefix in production (enforces `Secure`, `Path=/`, and no `Domain` attribute).
- Explicit `Max-Age` matching the server-side `sessions.expires_at` column.

### 5.2 Cookie Consent Banner & Script Blocking
- **Consent Categories**:
  1. `essential` (Always Active, cannot be disabled): Session auth, CSRF protection, Stripe payment processing, consent preference storage.
  2. `analytics` (Opt-in): Traffic/3D engagement analytics (e.g., GA4, PostHog, Vercel Analytics if cookie/tracker-based).
  3. `marketing` (Opt-in): Retargeting pixels, social embeds.
- **Strict Blocking Implementation**:
  - Consent state is stored in a minimal first-party cookie (`ta_consent`) parsed server-side and client-side via a `ConsentProvider`.
  - Non-essential `<Script>` components and third-party SDK initializers are **conditionally rendered only when `consent.analytics === true` or `consent.marketing === true`**. Zero tracking requests fire before explicit user opt-in.
  - Banner provides equal-prominence **"Accept All"**, **"Reject Non-Essential"**, and **"Customize Preferences"** controls (no dark patterns).
  - Persistent **"Cookie Settings"** link in the footer allows users to withdraw consent at any time, immediately halting trackers and purging non-essential cookies.

### 5.3 Additional GDPR Readiness
- Dedicated `/privacy-policy` and `/cookie-policy` pages documenting data controllers, processors (Supabase, Stripe, hosting), retention periods, and lawful bases.
- User account controls to **export personal data (JSON)** or **request account deletion** (hard-deleting PII while anonymizing mandatory accounting/tax order records).

---

## 6. Proposed Directory Structure (Preview)

```text
trupa-absolut/
├── CLAUDE.md
├── src/
│   ├── middleware.ts                 # IP ban gate, rate limiting, auth pre-check, security headers
│   ├── app/
│   │   ├── (public)/                 # Home (3D stage), /shows, /shows/[slug], /about, /privacy
│   │   ├── (auth)/                   # /login, /register
│   │   ├── (checkout)/               # /checkout/success, /checkout/cancel, /account/tickets
│   │   ├── admin/                    # Protected /admin, /admin/users, /admin/transactions, /admin/security
│   │   └── api/
│   │       ├── auth/                 # login, register, logout, session
│   │       ├── checkout/             # Stripe session creation
│   │       ├── webhooks/stripe/      # Raw-body verified webhook handler
│   │       └── admin/                # Admin-only REST endpoints (RBAC + audit logged)
│   ├── components/
│   │   ├── three/                    # R3F Canvas, 3D theatrical models, shaders, fallbacks
│   │   ├── gdpr/                     # CookieBanner, ConsentProvider, ConditionalScripts
│   │   └── ui/                       # Design system components
│   ├── db/                           # Drizzle/Prisma schema, migrations, server-only client
│   └── lib/
│       ├── auth.ts                   # Session creation, hashing, requireUser/requireAdmin
│       ├── security/                 # getClientIp, rateLimiter, ipBanCache, auditLog
│       └── stripe.ts                 # Stripe client & webhook processors
└── drizzle.config.ts / prisma/
```

---

## 7. Confirmed Decisions & Deferred Business Logic

### Confirmed
- **Color Theme**: Red & Gold mix (deep velvet crimson/burgundy, obsidian dark surfaces, metallic/burnished gold accents, warm ivory text).
- **3D Models**: Custom procedural 3D **theater masks** (no external `.glb` files needed), rendered as lightweight **visual accents** using Three.js / React Three Fiber.
- **Animations**: Floating/tilting 3D mask motion, golden spotlight & shimmer effects, and theatrical UI reveal transitions.

### Deferred (To Be Finalized by Owner)
- Seating model (general admission / price tiers vs. seat map)
- Guest checkout vs. login-required checkout
- Language(s) & currency (`RON` / `EUR`)
- QR e-ticket email delivery & check-in scanner scope
- Auth & ORM choice (Custom Argon2id vs. Supabase Auth; Drizzle vs. Prisma)
- Non-essential analytics/marketing scripts to gate behind GDPR consent
