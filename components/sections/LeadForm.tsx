"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { sectionIds, siteConfig } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Mirrors the fields accepted by POST /api/lead. */
interface LeadFormValues {
  name: string;
  phone: string;
  email: string;
  city: string;
  project_type: string;
  requirements: string;
  /** Honeypot — must stay empty (hidden from real users). */
  company: string;
}

type Status = "idle" | "submitting" | "success" | "error";

const projectTypes = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "hospitality", label: "Hospitality" },
  { value: "dealer", label: "Dealer / Partner" },
  { value: "other", label: "Other" },
];

const inputBase =
  "w-full rounded-xl border bg-ink-900/60 px-4 py-3 text-sm text-cream placeholder:text-cream/50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<LeadFormValues>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      city: "",
      project_type: "",
      requirements: "",
      company: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fields?: Record<string, string>;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        setServerMessage(
          data.message ??
            "Thank you! Your enquiry has been received. Our team will reach out shortly."
        );
        reset();
        return;
      }

      // Map server-side field errors back onto the form.
      if (res.status === 422 && data.fields) {
        for (const [field, message] of Object.entries(data.fields)) {
          setError(field as keyof LeadFormValues, {
            type: "server",
            message,
          });
        }
      }

      setStatus("error");
      setServerMessage(
        data.error ??
          "We couldn't submit your enquiry. Please review the form and try again."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred. Please check your connection and try again."
      );
    }
  });

  return (
    <section
      id={sectionIds.lead}
      className="section relative overflow-hidden bg-ink-900"
      aria-labelledby="lead-heading"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="container-luxe relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* Left: pitch */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Book a Consultation"
              title={
                <span id="lead-heading">
                  Let&apos;s Design Your{" "}
                  <span className="text-gradient-gold">Automated Home</span>
                </span>
              }
              description="Share a few details and an AUTOBREZ consultant will reach out to schedule a complimentary, no-obligation consultation — at your home or virtually."
            />

            <ul className="mt-8 flex flex-col gap-4">
              {[
                "Complimentary on-site or virtual consultation",
                "Bespoke quote with 300+ designer fabrics",
                "White-glove install & 5-year warranty",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-cream/75">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs text-gold"
                  >
                    ✓
                  </span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-1 text-sm text-cream/60">
              <span>
                Prefer to talk now?{" "}
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="font-semibold text-gold hover:text-gold-light"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </span>
            </div>
          </div>

          {/* Right: form card */}
          <Reveal direction="left">
            <div className="glass-strong rounded-2xl border border-white/10 p-6 shadow-glass sm:p-8">
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center gap-4 py-10 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-3xl text-gold ring-1 ring-gold/30">
                    ✓
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    Enquiry Received
                  </h3>
                  <p className="max-w-sm text-sm leading-relaxed text-cream/70">
                    {serverMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setServerMessage("");
                    }}
                    className="btn-outline mt-2"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                  {/* Honeypot — visually hidden, off accessibility tree */}
                  <div className="absolute left-[-9999px]" aria-hidden="true">
                    <label htmlFor="company">Company (leave blank)</label>
                    <input
                      id="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("company")}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-medium text-cream/70">
                        Full Name <span className="text-gold">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Aarav Kapoor"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`${inputBase} ${errors.name ? "border-red-500/70" : "border-white/10"}`}
                        {...register("name", {
                          required: "Please enter your full name.",
                          minLength: { value: 2, message: "Please enter your full name." },
                        })}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-xs font-medium text-cream/70">
                        Phone <span className="text-gold">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={`${inputBase} ${errors.phone ? "border-red-500/70" : "border-white/10"}`}
                        {...register("phone", {
                          required: "Please enter your phone number.",
                          pattern: {
                            value: /^[+()\-.\s\d]+$/,
                            message: "Phone number contains invalid characters.",
                          },
                          validate: (v) =>
                            (v.match(/\d/g)?.length ?? 0) >= 7 ||
                            "Please enter a valid phone number.",
                        })}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="text-xs text-red-400">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-medium text-cream/70">
                        Email <span className="text-gold">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`${inputBase} ${errors.email ? "border-red-500/70" : "border-white/10"}`}
                        {...register("email", {
                          required: "Please enter your email address.",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                            message: "Please enter a valid email address.",
                          },
                        })}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* City */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="city" className="text-xs font-medium text-cream/70">
                        City <span className="text-gold">*</span>
                      </label>
                      <input
                        id="city"
                        type="text"
                        autoComplete="address-level2"
                        placeholder="Mumbai"
                        aria-invalid={!!errors.city}
                        aria-describedby={errors.city ? "city-error" : undefined}
                        className={`${inputBase} ${errors.city ? "border-red-500/70" : "border-white/10"}`}
                        {...register("city", {
                          required: "Please enter your city.",
                          minLength: { value: 2, message: "Please enter your city." },
                        })}
                      />
                      {errors.city && (
                        <p id="city-error" className="text-xs text-red-400">
                          {errors.city.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project type */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="project_type" className="text-xs font-medium text-cream/70">
                      Project Type <span className="text-gold">*</span>
                    </label>
                    <select
                      id="project_type"
                      defaultValue=""
                      aria-invalid={!!errors.project_type}
                      aria-describedby={errors.project_type ? "project_type-error" : undefined}
                      className={`${inputBase} ${errors.project_type ? "border-red-500/70" : "border-white/10"}`}
                      {...register("project_type", {
                        required: "Please select a project type.",
                      })}
                    >
                      <option value="" disabled>
                        Select a project type…
                      </option>
                      {projectTypes.map((p) => (
                        <option key={p.value} value={p.value} className="bg-ink-800">
                          {p.label}
                        </option>
                      ))}
                    </select>
                    {errors.project_type && (
                      <p id="project_type-error" className="text-xs text-red-400">
                        {errors.project_type.message}
                      </p>
                    )}
                  </div>

                  {/* Requirements */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="requirements" className="text-xs font-medium text-cream/70">
                      Your Requirements <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="requirements"
                      rows={4}
                      placeholder="Tell us about your space — number of windows, rooms, preferred control style…"
                      aria-invalid={!!errors.requirements}
                      aria-describedby={errors.requirements ? "requirements-error" : undefined}
                      className={`${inputBase} resize-y ${errors.requirements ? "border-red-500/70" : "border-white/10"}`}
                      {...register("requirements", {
                        required: "Please tell us a little about your requirements.",
                        minLength: {
                          value: 5,
                          message: "Please tell us a little about your requirements.",
                        },
                      })}
                    />
                    {errors.requirements && (
                      <p id="requirements-error" className="text-xs text-red-400">
                        {errors.requirements.message}
                      </p>
                    )}
                  </div>

                  {/* Server error banner */}
                  {status === "error" && serverMessage && (
                    <p
                      role="alert"
                      aria-live="assertive"
                      className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                    >
                      {serverMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <span
                          aria-hidden
                          className="h-4 w-4 animate-spin rounded-full border-2 border-ink-900/40 border-t-ink-900"
                        />
                        Sending…
                      </>
                    ) : (
                      "Book My Free Consultation"
                    )}
                  </button>

                  <p className="text-center text-xs text-cream/60">
                    By submitting, you agree to be contacted by AUTOBREZ. We
                    respect your privacy and never share your details.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
