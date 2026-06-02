-- Migration: 0001_create_leads
-- Creates the `leads` table for AUTOBREZ consultation / dealer enquiries.
-- Target: Vercel Marketplace Neon Postgres (PostgreSQL 15+).
-- Idempotent: safe to run multiple times.

-- gen_random_uuid() is built into Postgres 13+ (pgcrypto). Ensure it's available.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS leads (
  id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text         NOT NULL,
  phone         text         NOT NULL,
  email         text,
  city          text,
  project_type  text,
  requirements  text,
  created_at    timestamptz  NOT NULL DEFAULT now()
);

-- Lightweight data-integrity guards (kept permissive so valid leads are never dropped).
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leads_name_not_blank') THEN
    ALTER TABLE leads ADD CONSTRAINT leads_name_not_blank  CHECK (length(btrim(name))  > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leads_phone_not_blank') THEN
    ALTER TABLE leads ADD CONSTRAINT leads_phone_not_blank CHECK (length(btrim(phone)) > 0);
  END IF;
END $$;

-- Index for the common access pattern: newest enquiries first.
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);

-- Helps dedupe / look up enquiries by contact details.
CREATE INDEX IF NOT EXISTS leads_email_idx ON leads (lower(email)) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS leads_phone_idx ON leads (phone);
