# RUVEXON

Premium frontend for RUVEXON, focused on intelligent engineering, robotics, industrial automation and AI systems.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production verification:

```bash
npm run lint
npm run build
npm run start
```

## Structure

- `src/app/` — App Router routes, metadata, sitemap and robots
- `src/components/` — shared layout, section and interactive UI components
- `src/data/catalog.ts` — static solution, platform, product and editorial content
- `src/app/api/leads/route.ts` — validated, rate-limited lead delivery endpoint

## Lead notifications

Copy `.env.example` to `.env.local` and configure:

- `RESEND_API_KEY` — a private Resend API key
- `LEAD_NOTIFICATION_EMAIL` — the recipient for new enquiries
- `LEAD_EMAIL_FROM` — a sender address on a domain verified with Resend

These settings are read only by the server. The lead endpoint validates and sanitizes submissions, checks a honeypot, limits requests to five per IP per 15 minutes per running server process, and sends notifications through Resend. If Resend is unavailable or not configured, the form displays an error and does not report success. For horizontally scaled deployments, enforce an additional shared rate limit at the hosting platform or with a shared store.

The floating chatbot saves only its non-personal conversation choices in browser storage. Contact details remain in memory until the user chooses to enquire, are passed to the contact form through temporary tab-scoped session storage, and are sent to the server only after form submission and consent. Product and platform cards remain illustrative concepts where applicable.

## Deployment URL

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (for example, `https://your-domain.example`) to populate absolute sitemap URLs and the sitemap reference in `robots.txt`. No company domain is assumed in the source.
