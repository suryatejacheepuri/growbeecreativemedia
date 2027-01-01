# Growbee Creative Media

Marketing site for **Growbee Creative Media** — Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Pages

- Home (hero, clients, services overview, portfolio, about, process, CTA)
- About
- Services (12 areas)
- Portfolio index + per-client case studies
- Contact / Start a project (validated form)

## Configuration

Contacts, clients, and services live in `src/config/site.ts`.

## Contact form

`POST /api/contact` validates input and sends mail via [Resend](https://resend.com) when `RESEND_API_KEY` is set. Without it, the API returns **503** and the UI shows an error (no fake success). Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL` (defaults to growbeecreativemedias@gmail.com)
- `CONTACT_FROM_EMAIL` (must be a verified sender in Resend)
- `NEXT_PUBLIC_SITE_URL` for production canonical URLs

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Azure Static Web Apps

The GitHub workflow runs `npm ci && npm run build` (Next.js hybrid). **Merge the site to `main`** before expecting production deploy—`main` must include `package.json` and the app, not only the workflow file.

In the Azure portal, add application settings for the contact form:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` (optional)
- `NEXT_PUBLIC_SITE_URL` (your `*.azurestaticapps.net` or custom domain)

## Logo assets

Optimized AVIF/WebP/JPG sets live in `public/logos/`. Regenerate with `node scripts/optimize-logos.mjs` (reads from Project store `media/logos/`). Paths and dimensions are in `src/config/site.ts`.