# RUVEXON Website

Marketing site for RUVEXON — intelligent engineering across robotics, industrial automation, Industrial IoT, AI systems, smart agriculture and drone systems.

## Tech Stack

- **Next.js 15** (App Router, Turbopack in dev) with static generation (SSG)
- **React 19** + TypeScript (strict mode)
- **Tailwind CSS v4** + custom design system in `src/app/globals.css`
- **Framer Motion** + **GSAP/ScrollTrigger** (lazy-loaded, reduced-motion aware)
- **Nodemailer** for enquiry/careers email delivery
- **Zod** for request validation

## Local Setup

```bash
npm ci          # install exact locked dependencies
cp .env.example .env.local   # then fill in real values
npm run dev     # http://localhost:3000
```

Production-style local run:

```bash
npm run build
npm start       # http://localhost:3000
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical domain used by `metadataBase`, sitemap, robots.txt, canonical URLs and JSON-LD. Defaults to `https://ruvexon.com`. |
| `SMTP_HOST` | Yes (forms) | SMTP server host (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | Yes (forms) | `465` (implicit TLS) or `587` |
| `SMTP_USER` | Yes (forms) | SMTP username / sender address |
| `SMTP_PASS` | Yes (forms) | SMTP password or app password |
| `LEAD_NOTIFICATION_EMAIL` | Yes (forms) | Recipient for contact/chatbot enquiries (`/api/leads`) |
| `CAREERS_EMAIL` | Yes (forms) | Recipient for internship applications (`/api/careers/apply`) |

If SMTP variables are missing, form endpoints return `503` — the site itself still works.

## Project Structure

```
src/
  app/                  # App Router pages, layouts, API routes, sitemap, robots
    api/leads/          # Contact + chatbot enquiry endpoint (JSON, rate-limited)
    api/careers/apply/  # Internship application endpoint (multipart, resume validation)
    products/[slug]/    # Unified product detail route (catalog, IoT, agriculture, drones)
  components/
    layout/             # Header, Footer
    sections/           # Page-level section components
    ui/                 # Cards, forms, chatbot, cursor, image guards
    seo/                # JSON-LD helpers
  data/                 # Static content: catalog, drones, careers, IoT, agriculture, AI
  lib/                  # email transport, rate limiter, lead schema
public/images/          # All local imagery (WebP); drones live under images/drones/
```

## Key Routes

- `/` — homepage (hero carousel, services, robotics platforms, drone systems, featured products)
- `/products` — product catalogue with search/filter
- `/products/precision-agriculture-drones`, `/products/industrial-drones` — drone category pages
- `/products/[slug]` — all product detail pages (32 generated, incl. 10 drones)
- `/solutions`, `/platforms`, `/engineering-services`, `/industries`, `/insights`, `/case-studies`
- `/smart-agriculture`, `/iot-products`, `/ai-industry-4-0` — dedicated hubs
- `/careers`, `/careers/apply/[programSlug]` — careers (apply pages are `noindex`)
- `/contact` — enquiry form (`#enquiry-form`)

## Forms & APIs

Both endpoints share protections: same-origin check, honeypot field, per-IP rate limit
(5 requests / 15 min), request-size caps, Zod schema validation, HTML-escaped email output.

- `POST /api/leads` — JSON enquiry from contact form and sales chatbot
- `POST /api/careers/apply` — multipart application with PDF/DOC/DOCX resume
  (4 MB cap, magic-byte + ZIP-structure validation, sanitized filename)

## Deployment

Any Node.js host or Vercel/Netlify works — the site is fully static except the two API routes.

### Vercel

1. Import the repo in Vercel — auto-detects Next.js, runs `npm run build`.
2. Set env vars in **Project → Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` = production domain (public)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (server-only secrets)
   - `LEAD_NOTIFICATION_EMAIL`, `CAREERS_EMAIL` (server-only)
3. No `vercel.json` needed — security headers come from `next.config.ts`.

**Vercel-specific limits:**

- Serverless request bodies are capped at ~4.5 MB. The careers resume limit is set to
  **4 MB** (`MAX_RESUME_BYTES` in `src/app/api/careers/apply/route.ts`) so multipart
  overhead stays under the platform cap. Do not raise it without a direct-to-storage upload flow.
- The rate limiter (`src/lib/lead-rate-limit.ts`) is **in-memory per instance**. On
  serverless it limits per warm instance, not globally. For strict global limits, add
  Upstash Redis and swap the Map for a Redis-backed store — credentials required.
- Both API routes use `runtime = "nodejs"` (required by nodemailer) — correct for Vercel.

1. Set all env vars from `.env.example` in the host dashboard.
2. Ensure `NEXT_PUBLIC_SITE_URL` matches the production domain.
3. `npm ci && npm run build` — output is `.next/` (or use the platform's auto-build).
4. No DNS, database, or external service configuration is required beyond SMTP.

## Verification Commands

```bash
npm run lint          # ESLint (next/core-web-vitals + typescript)
npm run build         # production build + type check
npm audit --omit=dev  # dependency vulnerability audit
```

## Troubleshooting

- **Forms return 503** — SMTP env vars missing or incomplete; check `isEmailConfigured()` inputs.
- **Forms return 502** — SMTP server rejected the message; verify app password and port/security mode.
- **Forms return 429** — rate limit hit (5 per 15 min per IP); wait or check `Retry-After`.
- **OG image warnings in build** — `NEXT_PUBLIC_SITE_URL` unset; it now defaults to `https://ruvexon.com`.
- **Missing drone images** — files must be `.webp` under `public/images/drones/`; missing files render a neutral placeholder slot by design.
- **Port 3000 in use** — stop the dev server or run `npx next start -p 3001`.
