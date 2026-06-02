/**
 * Server-side validation for the AUTOBREZ lead form.
 *
 * The route handler must NEVER trust client input. This module re-validates
 * every field (name, phone, email, city, project_type, requirements) regardless
 * of any client-side React Hook Form checks, and normalizes the values into the
 * `LeadInput` shape consumed by `lib/leads.ts`.
 */
import type { LeadInput } from "./leads";

/** Allowed project types. Kept in sync with the form's select options. */
export const PROJECT_TYPES = [
  "residential",
  "commercial",
  "hospitality",
  "dealer",
  "other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

/** Field-keyed validation errors, e.g. { email: "Enter a valid email address" }. */
export type FieldErrors = Partial<Record<keyof LeadFormFields, string>>;

/** Raw, untyped shape we expect from the request body (all optional/unknown). */
export interface LeadFormFields {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  city?: unknown;
  project_type?: unknown;
  requirements?: unknown;
}

export type ValidationResult =
  | { ok: true; data: LeadInput }
  | { ok: false; errors: FieldErrors };

// Length bounds — generous enough for real users, tight enough to block abuse.
const LIMITS = {
  name: { min: 2, max: 100 },
  phone: { min: 7, max: 20 }, // digit count, not raw string length
  email: { max: 254 },
  city: { min: 2, max: 100 },
  requirements: { min: 5, max: 2000 },
} as const;

// Reasonable, intentionally non-greedy email pattern (RFC-pragmatic).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Phone: digits, spaces, dashes, parens, dots, leading +.
const PHONE_ALLOWED_RE = /^[+()\-.\s\d]+$/;

/** Coerce an unknown value to a trimmed string ("" for non-strings/nullish). */
function asString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

/** Count the digits in a phone string. */
function countDigits(value: string): number {
  const match = value.match(/\d/g);
  return match ? match.length : 0;
}

/**
 * Validate and normalize raw lead form input.
 *
 * Returns `{ ok: true, data }` with a clean `LeadInput`, or
 * `{ ok: false, errors }` with one message per offending field.
 */
export function validateLead(input: LeadFormFields): ValidationResult {
  const errors: FieldErrors = {};

  const name = asString(input.name);
  const phone = asString(input.phone);
  const email = asString(input.email);
  const city = asString(input.city);
  const projectType = asString(input.project_type).toLowerCase();
  const requirements = asString(input.requirements);

  // name
  if (name.length < LIMITS.name.min) {
    errors.name = "Please enter your full name.";
  } else if (name.length > LIMITS.name.max) {
    errors.name = `Name must be ${LIMITS.name.max} characters or fewer.`;
  }

  // phone
  const digits = countDigits(phone);
  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!PHONE_ALLOWED_RE.test(phone)) {
    errors.phone = "Phone number contains invalid characters.";
  } else if (digits < LIMITS.phone.min || digits > LIMITS.phone.max) {
    errors.phone = "Please enter a valid phone number.";
  }

  // email
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // city
  if (city.length < LIMITS.city.min) {
    errors.city = "Please enter your city.";
  } else if (city.length > LIMITS.city.max) {
    errors.city = `City must be ${LIMITS.city.max} characters or fewer.`;
  }

  // project_type
  if (!projectType) {
    errors.project_type = "Please select a project type.";
  } else if (!PROJECT_TYPES.includes(projectType as ProjectType)) {
    errors.project_type = "Please select a valid project type.";
  }

  // requirements
  if (requirements.length < LIMITS.requirements.min) {
    errors.requirements = "Please tell us a little about your requirements.";
  } else if (requirements.length > LIMITS.requirements.max) {
    errors.requirements = `Requirements must be ${LIMITS.requirements.max} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      email: email.toLowerCase(),
      city,
      projectType,
      requirements,
    },
  };
}
