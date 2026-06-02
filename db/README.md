# Database — AUTOBREZ

Vercel Marketplace **Neon Postgres**. A single `leads` table stores consultation
and dealer enquiries from the landing-page form.

## Dependency

The DB client uses the Neon serverless HTTP driver (ideal for Vercel Functions):

```bash
npm install @neondatabase/serverless
```

## Files

| File                                 | Purpose                                                        |
| ------------------------------------ | -------------------------------------------------------------- |
| `db/schema.sql`                      | Canonical schema snapshot (quick reference / fresh bootstrap). |
| `db/migrations/0001_create_leads.sql`| Ordered, idempotent migration creating `leads`.                |
| `lib/db.ts`                          | Connection helper. Returns `null` when no DB env is present.   |
| `lib/leads.ts`                       | Typed `createLead()` / `listRecentLeads()` data access.        |

## `leads` table

| Column         | Type          | Notes                                  |
| -------------- | ------------- | -------------------------------------- |
| `id`           | `uuid`        | PK, `gen_random_uuid()`                |
| `name`         | `text`        | NOT NULL                               |
| `phone`        | `text`        | NOT NULL                               |
| `email`        | `text`        | nullable                               |
| `city`         | `text`        | nullable                               |
| `project_type` | `text`        | nullable (residential/commercial/etc.) |
| `requirements` | `text`        | nullable, free-form                    |
| `created_at`   | `timestamptz` | NOT NULL, `now()`                      |

## Setup

1. **Provision:** Vercel Dashboard → Storage → install **Neon** from the
   Marketplace and connect it to this project. Connection env vars
   (`DATABASE_URL`, `POSTGRES_URL`, …) are injected automatically.
2. **Pull locally:** `vercel env pull .env.local`
3. **Apply the schema** to the Neon database (via the Neon SQL editor, `psql`,
   or any client):

   ```bash
   psql "$DATABASE_URL" -f db/migrations/0001_create_leads.sql
   ```

## Graceful degradation

`lib/db.ts` reads the connection string from the standard Vercel/Neon env vars.
If **none** is set, `getSql()` returns `null` and `createLead()` returns
`{ ok: true, persisted: false, reason: "db-not-configured" }` — the API route
then logs the lead instead of crashing. This keeps local dev and
mis-provisioned deploys fully functional.
