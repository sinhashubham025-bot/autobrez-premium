/**
 * Neon Postgres connection helper for AUTOBREZ.
 *
 * Reads the connection string from the environment variables that the Vercel
 * Marketplace Neon integration auto-provisions. Designed to degrade gracefully:
 * when no DB env var is present (e.g. local dev without a DB, or a misconfigured
 * deploy), `getSql()` returns `null` instead of throwing, so callers can fall
 * back to console/email logging and the app never crashes.
 *
 * Uses @neondatabase/serverless (HTTP driver) which is the recommended client
 * for Vercel Functions / Fluid Compute — no connection pooling headaches.
 */
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Candidate env vars, in priority order. The Vercel Neon integration commonly
 * provisions several of these; we accept whichever is available. Pooled URLs
 * are preferred for serverless request/response workloads.
 */
const CONNECTION_ENV_VARS = [
  "DATABASE_URL",
  "POSTGRES_URL",
  "POSTGRES_PRISMA_URL",
  "DATABASE_URL_UNPOOLED",
  "POSTGRES_URL_NON_POOLING",
] as const;

function resolveConnectionString(): string | undefined {
  for (const key of CONNECTION_ENV_VARS) {
    const value = process.env[key];
    if (value && value.trim().length > 0) return value;
  }
  return undefined;
}

/** True when a usable Postgres connection string is present in the environment. */
export function isDatabaseConfigured(): boolean {
  return resolveConnectionString() !== undefined;
}

// Cache the client across invocations within the same instance.
// `undefined` = not yet resolved; `null` = resolved, but no DB configured.
let cachedSql: NeonQueryFunction<false, false> | null | undefined;

/**
 * Returns a tagged-template SQL client, or `null` when the database is not
 * configured. Always check the return value:
 *
 *   const sql = getSql();
 *   if (!sql) { ...graceful fallback... }
 *   const rows = await sql`SELECT 1`;
 */
export function getSql(): NeonQueryFunction<false, false> | null {
  if (cachedSql !== undefined) return cachedSql;

  const connectionString = resolveConnectionString();
  if (!connectionString) {
    cachedSql = null;
    return null;
  }

  cachedSql = neon(connectionString);
  return cachedSql;
}
