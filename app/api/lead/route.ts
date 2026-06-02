/**
 * POST /api/lead — AUTOBREZ consultation / dealer enquiry intake.
 *
 * Responsibilities:
 *   1. Parse JSON body safely.
 *   2. Rate-limit per client IP (basic abuse guard).
 *   3. Server-side validate every field (never trust the client).
 *   4. Spam-guard (honeypot + heuristics) — silently accept & drop bots.
 *   5. Persist to Neon Postgres via the typed data layer.
 *   6. Gracefully fall back to console/email logging when no DB is configured.
 *   7. Return clear JSON with correct HTTP status codes.
 *
 * Runs on the Node.js runtime (the Neon serverless driver works on both, but
 * Node keeps the in-memory rate limiter most effective).
 */
import { NextResponse } from "next/server";
import { createLead } from "@/lib/leads";
import { validateLead } from "@/lib/validation";
import { getClientIp, looksLikeSpam, rateLimit } from "@/lib/rate-limit";
import { logLeadFallback } from "@/lib/logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Consistent JSON error responder. */
function errorResponse(
  status: number,
  message: string,
  extra?: Record<string, unknown>
) {
  return NextResponse.json(
    { ok: false, error: message, ...extra },
    { status }
  );
}

export async function POST(request: Request) {
  // 1. Rate limit (before doing any real work).
  const ip = getClientIp(request.headers);
  const limit = rateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please try again in a moment.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      }
    );
  }

  // 2. Content-Type sanity check.
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return errorResponse(415, "Unsupported content type. Send application/json.");
  }

  // 3. Parse JSON body safely.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "Invalid JSON in request body.");
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return errorResponse(400, "Request body must be a JSON object.");
  }

  const raw = body as Record<string, unknown>;

  // 4. Validate the fields.
  const result = validateLead(raw);
  if (!result.ok) {
    return errorResponse(422, "Please correct the highlighted fields.", {
      fields: result.errors,
    });
  }

  const lead = result.data;

  // 5. Spam guard. Honeypot field is named `company` (hidden in the form).
  const honeypot =
    typeof raw.company === "string"
      ? raw.company
      : typeof raw.website === "string"
        ? raw.website
        : "";

  if (
    looksLikeSpam({
      name: lead.name,
      requirements: lead.requirements ?? "",
      honeypot,
    })
  ) {
    // Silently accept so bots don't learn they were caught. Nothing persisted.
    return NextResponse.json(
      { ok: true, message: "Thank you. We'll be in touch shortly." },
      { status: 200 }
    );
  }

  // 6. Persist (with graceful fallback).
  try {
    const saved = await createLead(lead);

    if (saved.ok && saved.persisted) {
      return NextResponse.json(
        {
          ok: true,
          message:
            "Thank you! Your enquiry has been received. Our team will reach out shortly.",
          id: saved.lead.id,
        },
        { status: 201 }
      );
    }

    if (saved.ok && !saved.persisted) {
      // DB not configured — log instead so the lead isn't lost.
      logLeadFallback(lead, saved.reason);
      return NextResponse.json(
        {
          ok: true,
          message:
            "Thank you! Your enquiry has been received. Our team will reach out shortly.",
          persisted: false,
        },
        { status: 202 }
      );
    }

    // DB configured but the write failed. Capture via log, then surface a 5xx.
    logLeadFallback(lead, saved.reason);
    console.error("[AUTOBREZ][lead] DB write failed:", saved.error);
    return errorResponse(
      503,
      "We couldn't save your enquiry right now. Please try again shortly."
    );
  } catch (error) {
    // Defensive: createLead is designed not to throw, but never 500 silently.
    logLeadFallback(lead, "unexpected-error");
    console.error("[AUTOBREZ][lead] Unexpected error:", error);
    return errorResponse(
      500,
      "Something went wrong. Please try again shortly."
    );
  }
}

/** Reject non-POST verbs with a clear 405 + Allow header. */
export async function GET() {
  return new NextResponse(
    JSON.stringify({ ok: false, error: "Method not allowed. Use POST." }),
    {
      status: 405,
      headers: { Allow: "POST", "Content-Type": "application/json" },
    }
  );
}

export const PUT = GET;
export const PATCH = GET;
export const DELETE = GET;
