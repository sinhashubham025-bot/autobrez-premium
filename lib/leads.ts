/**
 * Typed data-access layer for the `leads` table.
 *
 * The /api/lead route handler should call `createLead()`. It always returns a
 * result object (never throws on a missing DB) so the API can respond with a
 * friendly success message and, when the DB is absent, fall back to logging.
 */
import { getSql, isDatabaseConfigured } from "./db";

/** Shape of the data captured by the landing-page lead form. */
export interface LeadInput {
  name: string;
  phone: string;
  email?: string | null;
  city?: string | null;
  projectType?: string | null;
  requirements?: string | null;
}

/** A persisted lead row, as stored in Postgres. */
export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  city: string | null;
  project_type: string | null;
  requirements: string | null;
  created_at: string;
}

export type CreateLeadResult =
  | { ok: true; persisted: true; lead: Lead }
  /** DB not configured — caller should fall back to console/email logging. */
  | { ok: true; persisted: false; reason: "db-not-configured" }
  /** DB configured but the write failed — caller may retry or log. */
  | { ok: false; persisted: false; reason: "db-error"; error: string };

/** Trim a string and coerce empty/whitespace to null. */
function nullifyBlank(value: string | null | undefined): string | null {
  if (value == null) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Persist a lead. Never throws — returns a discriminated result so the caller
 * can degrade gracefully when the database is unavailable.
 */
export async function createLead(input: LeadInput): Promise<CreateLeadResult> {
  const sql = getSql();

  // Graceful degradation: no DB configured.
  if (!sql) {
    return { ok: true, persisted: false, reason: "db-not-configured" };
  }

  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = nullifyBlank(input.email);
  const city = nullifyBlank(input.city);
  const projectType = nullifyBlank(input.projectType);
  const requirements = nullifyBlank(input.requirements);

  try {
    const rows = (await sql`
      INSERT INTO leads (name, phone, email, city, project_type, requirements)
      VALUES (${name}, ${phone}, ${email}, ${city}, ${projectType}, ${requirements})
      RETURNING id, name, phone, email, city, project_type, requirements, created_at
    `) as Lead[];

    return { ok: true, persisted: true, lead: rows[0] };
  } catch (error) {
    return {
      ok: false,
      persisted: false,
      reason: "db-error",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Fetch recent leads (newest first). Returns an empty array when the DB is not
 * configured, so admin/listing views never crash.
 */
export async function listRecentLeads(limit = 50): Promise<Lead[]> {
  const sql = getSql();
  if (!sql) return [];

  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 500);
  const rows = (await sql`
    SELECT id, name, phone, email, city, project_type, requirements, created_at
    FROM leads
    ORDER BY created_at DESC
    LIMIT ${safeLimit}
  `) as Lead[];

  return rows;
}

export { isDatabaseConfigured };
