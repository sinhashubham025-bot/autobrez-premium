/**
 * Vercel project configuration for AUTOBREZ (TypeScript-native `vercel.ts`).
 *
 * This replaces the legacy `vercel.json` with a fully-typed config powered by
 * `@vercel/config`. It is consumed by the Vercel build pipeline and by the
 * Vercel CLI (`vercel`, `vercel --prod`).
 *
 * What it configures:
 *   - Next.js (App Router) framework detection + build/install commands.
 *   - Deploy region close to the primary audience (Mumbai – `bom1`) so the
 *     `/api/lead` function and Neon Postgres queries stay low-latency.
 *   - Function tuning for the lead-intake route (Fluid Compute, Node.js).
 *   - Security headers (HSTS, no-sniff, frame/Referrer/Permissions policy).
 *   - Long-lived immutable caching for Next.js static assets + public files.
 *
 * Database (Neon Postgres) connection variables are NOT defined here. They are
 * auto-provisioned by the Vercel Marketplace Neon integration and injected into
 * every environment at deploy time. `lib/db.ts` reads whichever of the standard
 * Neon/Vercel vars is present. See README.md → "Environment variables".
 */
import { routes, type VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  framework: "nextjs",
  buildCommand: "npm run build",
  installCommand: "npm install",
  // When null/omitted Vercel auto-detects, but pinning keeps deploys explicit.
  outputDirectory: ".next",

  // Deploy Functions near the primary (India) audience. Adjust as the market
  // expands; multiple regions can be listed for failover.
  regions: ["bom1"],

  // Per-function tuning. The key is a glob matched against the project's
  // serverless function source paths (Next.js App Router route handlers).
  // The lead-intake endpoint is lightweight; a short timeout is plenty and
  // protects against hung Neon connections.
  functions: {
    "app/api/lead/route.ts": {
      maxDuration: 15,
      memory: 1024,
    },
  },

  // --- Security headers (apply to every route) ----------------------------
  headers: [
    routes.header("/(.*)", [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
    ]),

    // --- Immutable caching for fingerprinted static assets -----------------
    // Next.js emits content-hashed files under /_next/static — safe to cache
    // aggressively for a year.
    routes.cacheControl("/_next/static/(.*)", {
      public: true,
      maxAge: "1year",
      immutable: true,
    }),
    routes.cacheControl("/fonts/(.*)", {
      public: true,
      maxAge: "1year",
      immutable: true,
    }),
  ],
};

export default config;
