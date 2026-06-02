// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LeadForm } from "@/components/sections/LeadForm";

/**
 * LeadForm component tests.
 *
 * `fetch` is mocked so success / error states are driven deterministically.
 * Client-side validation (react-hook-form) runs for real. The final block is an
 * accessibility smoke check (labelled controls, aria wiring, labelled region).
 */

/** Build a fake fetch Response with the bits the component reads. */
function fakeResponse(status: number, body: unknown) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/full name/i), "Aarav Kapoor");
  await user.type(screen.getByLabelText(/phone/i), "+91 98765 43210");
  await user.type(screen.getByLabelText(/email/i), "aarav@example.com");
  await user.type(screen.getByLabelText(/city/i), "Mumbai");
  await user.selectOptions(screen.getByLabelText(/project type/i), "residential");
  await user.type(
    screen.getByLabelText(/your requirements/i),
    "Eight windows over two floors; want app and voice scenes."
  );
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("LeadForm — client validation", () => {
  it("shows field errors and does NOT call the API on an empty submit", async () => {
    const user = userEvent.setup();
    render(<LeadForm />);

    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    expect(await screen.findByText("Please enter your full name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your phone number.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("flags a malformed email before submitting", async () => {
    const user = userEvent.setup();
    render(<LeadForm />);

    await user.type(screen.getByLabelText(/email/i), "nope");
    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    expect(
      await screen.findByText("Please enter a valid email address.")
    ).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("LeadForm — submit success", () => {
  it("posts to /api/lead and renders the success state", async () => {
    const user = userEvent.setup();
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValue(
      fakeResponse(201, { ok: true, message: "Thank you! Enquiry received.", id: "lead_1" })
    );

    render(<LeadForm />);
    await fillValidForm(user);
    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    expect(
      await screen.findByRole("heading", { name: /enquiry received/i })
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith(
      "/api/lead",
      expect.objectContaining({ method: "POST" })
    );

    // The posted body carries the form values as JSON.
    const [, init] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    const sent = JSON.parse(init.body as string);
    expect(sent).toMatchObject({
      name: "Aarav Kapoor",
      email: "aarav@example.com",
      project_type: "residential",
    });
  });
});

describe("LeadForm — submit error", () => {
  it("renders a server error banner and maps field errors", async () => {
    const user = userEvent.setup();
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValue(
      fakeResponse(422, {
        ok: false,
        error: "Please correct the highlighted fields.",
        fields: { phone: "Please enter a valid phone number." },
      })
    );

    render(<LeadForm />);
    await fillValidForm(user);
    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Please correct the highlighted fields.");
    // Server-mapped field error is shown on the phone input.
    expect(
      await screen.findByText("Please enter a valid phone number.")
    ).toBeInTheDocument();
  });

  it("shows a network error message when fetch rejects", async () => {
    const user = userEvent.setup();
    (fetch as ReturnType<typeof vi.fn>).mockRejectedValue(new Error("offline"));

    render(<LeadForm />);
    await fillValidForm(user);
    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(/network error/i);
  });
});

describe("LeadForm — accessibility smoke checks", () => {
  it("exposes every required control with an accessible name", () => {
    render(<LeadForm />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/city/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/project type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/your requirements/i)).toBeInTheDocument();
  });

  it("labels the form region via aria-labelledby", () => {
    const { container } = render(<LeadForm />);
    const section = container.querySelector("section#consultation");
    expect(section).toHaveAttribute("aria-labelledby", "lead-heading");
    expect(document.getElementById("lead-heading")).toBeInTheDocument();
  });

  it("wires aria-invalid + aria-describedby on an invalid field", async () => {
    const user = userEvent.setup();
    render(<LeadForm />);

    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    const name = await screen.findByLabelText(/full name/i);
    await waitFor(() => expect(name).toHaveAttribute("aria-invalid", "true"));
    expect(name).toHaveAttribute("aria-describedby", "name-error");
    // The referenced element actually exists and holds the message.
    const describedBy = name.getAttribute("aria-describedby")!;
    expect(document.getElementById(describedBy)).toHaveTextContent(
      "Please enter your full name."
    );
  });

  it("announces success via a polite live region", async () => {
    const user = userEvent.setup();
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValue(
      fakeResponse(201, { ok: true, message: "Thank you!" })
    );

    render(<LeadForm />);
    await fillValidForm(user);
    await user.click(
      screen.getByRole("button", { name: /book my free consultation/i })
    );

    const status = await screen.findByRole("status");
    expect(within(status).getByText(/enquiry received/i)).toBeInTheDocument();
  });
});
