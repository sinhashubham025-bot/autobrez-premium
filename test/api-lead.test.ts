import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * /api/lead route-handler tests.
 *
 * The data layer (`@/lib/leads`) and the fallback logger are mocked so each DB
 * outcome (persisted, db-not-configured, db-error) is exercised deterministically
 * — no real Postgres needed. Validation, rate-limiting and spam heuristics run
 * for real. Every request uses a unique client IP so the in-memory rate limiter
 * (5 hits / IP / minute) never bleeds between tests.
 */
import { createLead } from "@/lib/leads";
import { logLeadFallback } from "@/lib/logger";
import { POST, GET, PUT } from "@/app/api/lead/route";

vi.mock("@/lib/leads", () => ({
  createLead: vi.fn(),
}));
vi.mock("@/lib/logger", () => ({
  logLeadFallback: vi.fn(),
}));

const mockCreateLead = vi.mocked(createLead);
const mockLog = vi.mocked(logLeadFallback);

let ipCounter = 0;
/** Build a POST Request with a unique IP to dodge the shared rate limiter. */
function makeRequest(
  body: unknown,
  opts: { contentType?: string | null; raw?: string } = {}
) {
  ipCounter += 1;
  const headers = new Headers({ "x-forwarded-for": `10.0.0.${ipCounter}` });
  const contentType =
    opts.contentType === undefined ? "application/json" : opts.contentType;
  if (contentType) headers.set("content-type", contentType);
  return new Request("http://localhost/api/lead", {
    method: "POST",
    headers,
    body: opts.raw !== undefined ? opts.raw : JSON.stringify(body),
  });
}

const validPayload = {
  name: "Aarav Kapoor",
  phone: "+91 98765 43210",
  email: "aarav@example.com",
  city: "Mumbai",
  project_type: "residential",
  requirements: "Eight windows over two floors; want app and voice scenes.",
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("POST /api/lead — valid submit (persisted)", () => {
  it("returns 201 with the new lead id when the DB write succeeds", async () => {
    mockCreateLead.mockResolvedValue({
      ok: true,
      persisted: true,
      lead: {
        id: "lead_123",
        name: "Aarav Kapoor",
        phone: "+91 98765 43210",
        email: "aarav@example.com",
        city: "Mumbai",
        project_type: "residential",
        requirements: "Eight windows over two floors; want app and voice scenes.",
        created_at: "2026-06-02T00:00:00.000Z",
      },
    });

    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json).toMatchObject({ ok: true, id: "lead_123" });
    expect(mockCreateLead).toHaveBeenCalledOnce();
    // Email is normalized to lowercase before persistence.
    expect(mockCreateLead).toHaveBeenCalledWith(
      expect.objectContaining({ email: "aarav@example.com", projectType: "residential" })
    );
    expect(mockLog).not.toHaveBeenCalled();
  });
});

describe("POST /api/lead — validation failures", () => {
  it("returns 422 with per-field errors and never touches the DB", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, email: "bad", phone: "12" })
    );
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.fields.email).toBeDefined();
    expect(json.fields.phone).toBeDefined();
    expect(mockCreateLead).not.toHaveBeenCalled();
  });

  it("returns 400 for invalid JSON", async () => {
    const res = await POST(makeRequest(null, { raw: "{not-json" }));
    expect(res.status).toBe(400);
    expect(mockCreateLead).not.toHaveBeenCalled();
  });

  it("returns 400 when the body is a JSON array (not an object)", async () => {
    const res = await POST(makeRequest([1, 2, 3]));
    expect(res.status).toBe(400);
  });

  it("returns 415 for a non-JSON content type", async () => {
    const res = await POST(
      makeRequest(validPayload, { contentType: "text/plain" })
    );
    expect(res.status).toBe(415);
    expect(mockCreateLead).not.toHaveBeenCalled();
  });
});

describe("POST /api/lead — DB-absent fallback", () => {
  it("returns 202 and logs the lead when the DB is not configured", async () => {
    mockCreateLead.mockResolvedValue({
      ok: true,
      persisted: false,
      reason: "db-not-configured",
    });

    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(202);
    const json = await res.json();
    expect(json).toMatchObject({ ok: true, persisted: false });
    // The enquiry must not be lost — fallback logger captures it.
    expect(mockLog).toHaveBeenCalledOnce();
  });

  it("returns 503 and logs when the DB write errors", async () => {
    mockCreateLead.mockResolvedValue({
      ok: false,
      persisted: false,
      reason: "db-error",
      error: "connection refused",
    });

    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(mockLog).toHaveBeenCalledOnce();
  });
});

describe("POST /api/lead — spam guard", () => {
  it("silently accepts (200) honeypot submissions without persisting", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, company: "definitely-a-bot" })
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(mockCreateLead).not.toHaveBeenCalled();
  });
});

describe("POST /api/lead — rate limiting", () => {
  it("returns 429 after exceeding the per-IP limit", async () => {
    mockCreateLead.mockResolvedValue({
      ok: true,
      persisted: false,
      reason: "db-not-configured",
    });
    const ip = "172.16.99.1";
    const fire = () =>
      POST(
        new Request("http://localhost/api/lead", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-forwarded-for": ip,
          },
          body: JSON.stringify(validPayload),
        })
      );

    const statuses: number[] = [];
    for (let i = 0; i < 7; i += 1) {
      statuses.push((await fire()).status);
    }
    expect(statuses).toContain(429);
  });
});

describe("/api/lead — non-POST verbs", () => {
  it("rejects GET with 405 and an Allow header", async () => {
    const res = await GET();
    expect(res.status).toBe(405);
    expect(res.headers.get("Allow")).toBe("POST");
  });

  it("rejects PUT with 405", async () => {
    const res = await PUT();
    expect(res.status).toBe(405);
  });
});
