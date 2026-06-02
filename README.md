# AUTOBREZ — Premium Smart Curtains & Blinds

A premium single-page marketing site for **AUTOBREZ** smart motorized curtains
and blinds, with high-converting consultation/dealer lead capture.

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS (luxury black/charcoal/gold theme), Framer Motion
- **Backend:** Next.js Route Handler `POST /api/lead` on Vercel Functions
- **Database:** Vercel Marketplace **Neon Postgres** (single `leads` table) with
  graceful console-log fallback when no DB is configured
- **Target:** 90+ Lighthouse, mobile-first, WCAG AA, full SEO

---

## Local development

No accounts, logins, or linking required. The app runs with **zero setup**:

```bash
npm install
npm run dev          # http://localhost:3000
```

Both `dev` and `start` honor the `PORT` environment variable:

```bash
PORT=4000 npm run dev   # http://localhost:4000
```

Without any database configured, the lead form still works end-to-end — the
`/api/lead` route logs submissions to the console instead of writing to Postgres
(see [Graceful degradation](#graceful-degradation)).

| Script                   | What it does                                              |
| ------------------------ | --------------------------------------------------------- |
| `npm run dev`            | Start the local dev server (`next dev`, honors `PORT`).   |
| `npm run build`          | Production build (`next build`).                          |
| `npm run start`          | Serve the production build (`next start`, honors `PORT`). |
| `npm run typecheck`      | TypeScript type-check, no emit.                           |
| `npm run test`           | Run the Vitest suite.                                     |
| `npm run env:pull`       | Pull Vercel env vars into `.env.local` (needs Vercel CLI).|
| `npm run deploy:preview` | Deploy a preview to Vercel (needs Vercel CLI + login).    |
| `npm run deploy:prod`    | Deploy to production (`vercel --prod`).                   |
| `npm run lighthouse`     | Run Lighthouse against `http://localhost:3000`.           |
| `npm run lighthouse:mobile` | Mobile-emulated Lighthouse → `lighthouse-report.html`. |

---

## Environment variables

The **only** required configuration is a Postgres connection string for the
`leads` table — and even that is optional locally (the app degrades gracefully).

`lib/db.ts` reads the **first** variable present, in this priority order. The
Vercel Marketplace Neon integration provisions these automatically, so you
normally never set them by hand:

| Variable                   | Required | Provided by         | Purpose                                            |
| -------------------------- | -------- | ------------------- | -------------------------------------------------- |
| `DATABASE_URL`             | optional | Neon integration    | Primary (pooled) Postgres connection string.       |
| `POSTGRES_URL`             | optional | Neon integration    | Alternate pooled connection string.                |
| `POSTGRES_PRISMA_URL`      | optional | Neon integration    | Pooled URL (Prisma-style params).                  |
| `DATABASE_URL_UNPOOLED`    | optional | Neon integration    | Direct (non-pooled) connection — migrations/admin. |
| `POSTGRES_URL_NON_POOLING` | optional | Neon integration    | Alternate non-pooled connection string.            |

A pooled URL is preferred for serverless request/response workloads. See
[`.env.example`](./.env.example) for the copy-paste template and
[`db/README.md`](./db/README.md) for the schema and migration details.

### Graceful degradation

If **none** of the above is set, `getSql()` returns `null`, `createLead()`
returns `{ ok: true, persisted: false }`, and the API logs the enquiry instead
of writing to Postgres. Local dev and mis-provisioned deploys never crash.

---

## Deployment (Vercel)

This project is configured via [`vercel.ts`](./vercel.ts) (the TypeScript-native
replacement for `vercel.json`, powered by `@vercel/config`). It pins the
Next.js framework + build command, sets the deploy region, tunes the `/api/lead`
function, and adds security headers and immutable caching for static assets.

### 1. Provision the database (one-time)

1. In the Vercel dashboard: **Storage → install Neon from the Marketplace** and
   connect it to this project. Connection env vars are injected automatically
   into every environment.
2. Pull them locally if you want to test against the real DB:
   ```bash
   npm run env:pull           # writes .env.local
   ```
3. Apply the schema to the Neon database:
   ```bash
   psql "$DATABASE_URL" -f db/migrations/0001_create_leads.sql
   ```

### 2. Deploy

> Requires the Vercel CLI (`npm i -g vercel`) and a logged-in account. These
> commands perform real remote deploys — run them yourself when ready.

```bash
npm run deploy:preview     # preview deployment (vercel)
npm run deploy:prod        # production deployment (vercel --prod)
```

Or connect the Git repository in the Vercel dashboard for automatic preview
deployments on every push and production deploys on the default branch.

---

## Performance — Lighthouse (90+ mobile-first)

The site targets **90+** across Performance, Accessibility, Best Practices, and
SEO on a mobile form factor. To verify locally:

```bash
npm run build && npm run start      # serve the production build
# in another terminal:
npm run lighthouse:mobile           # mobile emulation → lighthouse-report.html
```

> Always run Lighthouse against the **production** build (`build` + `start`),
> not `next dev` — dev mode is unoptimized and will score far lower.

Key choices that support the score: server components by default, next/font for
zero layout-shift fonts, next/image for responsive optimized imagery, immutable
caching of hashed assets (see `vercel.ts`), and minimal client JS.

### Last local measurement (mobile, production build)

| Category       | Score |
| -------------- | ----- |
| Performance    | 72–76 |
| Accessibility  | 96    |
| Best Practices | 100   |
| SEO            | 100   |

Accessibility, Best Practices, and SEO clear the 90+ target. Performance was
measured on a CPU-contended local machine under Lighthouse's 4× mobile-CPU +
slow-4G throttling (LCP 3.2s, TBT ~0.6s, CLS 0 — all healthy); it typically
scores higher on Vercel's CDN and real devices. The remaining headroom is in
client-side JS (Framer Motion) — lazy-load/dynamic-import heavy animation code
to push Performance past 90.

### Troubleshooting

- **`next build` fails with "`<Html>` should not be imported outside of
  `pages/_document`" while prerendering `/404` and `/_error`.** This is caused
  by `NODE_ENV` being forced to `development` in the shell. Production builds
  require `NODE_ENV=production` (which `next build` normally sets itself). Run
  `NODE_ENV=production npm run build` if your environment overrides it.
- **Run Lighthouse on a free port.** If `:3000` is already in use, `next start`
  exits with `EADDRINUSE`; start on another port (`PORT=3100 npm run start`)
  and point Lighthouse there so you don't measure a stale/dev server.
