import { describe, it, expect } from "vitest";
import { validateLead, PROJECT_TYPES } from "@/lib/validation";

/** A fully valid raw body (request-shaped: snake_case project_type). */
function validBody(overrides: Record<string, unknown> = {}) {
  return {
    name: "Aarav Kapoor",
    phone: "+91 98765 43210",
    email: "aarav@example.com",
    city: "Mumbai",
    project_type: "residential",
    requirements: "We have 8 windows across two floors and want app + voice control.",
    ...overrides,
  };
}

describe("validateLead — happy path", () => {
  it("accepts a complete, valid submission and normalizes it", () => {
    const result = validateLead(validBody());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data).toMatchObject({
      name: "Aarav Kapoor",
      phone: "+91 98765 43210",
      city: "Mumbai",
      projectType: "residential",
    });
    // email is lowercased and trimmed.
    expect(result.data.email).toBe("aarav@example.com");
  });

  it("lowercases the email and project type", () => {
    const result = validateLead(
      validBody({ email: "  AARAV@Example.COM ", project_type: "DEALER" })
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.email).toBe("aarav@example.com");
    expect(result.data.projectType).toBe("dealer");
  });

  it("accepts every advertised project type", () => {
    for (const type of PROJECT_TYPES) {
      const result = validateLead(validBody({ project_type: type }));
      expect(result.ok, `project_type=${type}`).toBe(true);
    }
  });
});

describe("validateLead — field failures", () => {
  it("rejects a missing/short name", () => {
    const result = validateLead(validBody({ name: "A" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.name).toBeDefined();
  });

  it("rejects a phone with too few digits", () => {
    const result = validateLead(validBody({ phone: "12345" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.phone).toBeDefined();
  });

  it("rejects a phone with invalid characters", () => {
    const result = validateLead(validBody({ phone: "98765abc!!" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.phone).toBeDefined();
  });

  it("rejects a malformed email", () => {
    const result = validateLead(validBody({ email: "not-an-email" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.email).toBeDefined();
  });

  it("rejects an unknown project type", () => {
    const result = validateLead(validBody({ project_type: "spaceship" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.project_type).toBeDefined();
  });

  it("rejects too-short requirements", () => {
    const result = validateLead(validBody({ requirements: "hi" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.requirements).toBeDefined();
  });

  it("reports multiple errors at once for an empty body", () => {
    const result = validateLead({});
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).length).toBeGreaterThanOrEqual(5);
  });

  it("ignores non-string field types safely", () => {
    const result = validateLead({
      name: 12345,
      phone: { evil: true },
      email: ["a@b.com"],
      city: null,
      project_type: undefined,
      requirements: false,
    });
    expect(result.ok).toBe(false);
  });
});
