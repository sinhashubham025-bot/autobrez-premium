-- AUTOBREZ — Database Schema (reference snapshot)
-- ------------------------------------------------
-- This is the canonical, up-to-date schema. It mirrors the cumulative result
-- of applying everything in db/migrations/ in order. Use migrations to evolve
-- production; use this file as a quick reference or to bootstrap a fresh DB.
--
-- Provider: Vercel Marketplace Neon Postgres (PostgreSQL 15+).

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- leads: consultation / dealer enquiries captured by the landing page lead form.
CREATE TABLE IF NOT EXISTS leads (
  id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text         NOT NULL CHECK (length(btrim(name))  > 0),
  phone         text         NOT NULL CHECK (length(btrim(phone)) > 0),
  email         text,
  city          text,
  project_type  text,         -- e.g. 'residential', 'commercial', 'dealer'
  requirements  text,         -- free-form notes from the enquirer
  created_at    timestamptz  NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_email_idx      ON leads (lower(email)) WHERE email IS NOT NULL;
CREATE INDEX IF NOT EXISTS leads_phone_idx      ON leads (phone);
