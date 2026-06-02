/**
 * Lead notification fallback.
 *
 * When the database is not configured (no DB env var present), the /api/lead
 * route still needs to capture the enquiry so it isn't lost. This logs a clearly
 * marked, structured record to the server console (visible in Vercel Function
 * logs) and provides a single seam where an email/Slack/webhook notifier can be
 * wired in later without touching the route handler.
 */
import type { LeadInput } from "./leads";

export function logLeadFallback(lead: LeadInput, reason: string): void {
  // Structured, greppable line for Vercel log drains.
  console.warn(
    "[AUTOBREZ][lead-fallback] DB unavailable — captured lead via log only.",
    JSON.stringify({
      reason,
      receivedAt: new Date().toISOString(),
      lead: {
        name: lead.name,
        phone: lead.phone,
        email: lead.email ?? null,
        city: lead.city ?? null,
        projectType: lead.projectType ?? null,
        requirements: lead.requirements ?? null,
      },
    })
  );

  // Optional email notification hook. If a LEAD_NOTIFY_EMAIL and an email
  // provider are configured in the future, dispatch here. Kept as a no-op seam
  // so the route handler logic stays unchanged.
  // await sendLeadEmail(process.env.LEAD_NOTIFY_EMAIL, lead);
}
