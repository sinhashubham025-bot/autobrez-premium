import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "The silence is unreal. Our curtains glide open at sunrise and I never hear a thing — it feels like the house simply breathes with us.",
    name: "Aarav & Meera Kapoor",
    role: "Penthouse Owners, Mumbai",
    initials: "AK",
  },
  {
    quote:
      "We automated 38 windows across the property. Guests are genuinely stunned, and our staff finally have one app for every room.",
    name: "Rohan Desai",
    role: "GM, Boutique Resort, Goa",
    initials: "RD",
  },
  {
    quote:
      "From measurement to install, it was flawless. The blackout blinds in our media room transformed movie nights completely.",
    name: "Sara Mathew",
    role: "Villa Owner, Bengaluru",
    initials: "SM",
  },
  {
    quote:
      "AUTOBREZ integrated with our existing HomeKit setup in minutes. Sun-tracking alone has cut our afternoon cooling bills noticeably.",
    name: "Vikram Singh",
    role: "Smart-Home Enthusiast, Delhi",
    initials: "VS",
  },
  {
    quote:
      "Five years in, still whisper-quiet and flawless. Their lifetime service promise is the real deal — true luxury is reliability.",
    name: "Priya Nair",
    role: "Architect, Kochi",
    initials: "PN",
  },
  {
    quote:
      "The brass keypad is a piece of jewellery on the wall. Form and function, exactly what we wanted for the suites.",
    name: "Imran Sheikh",
    role: "Hospitality Designer, Udaipur",
    initials: "IS",
  },
];

export function Testimonials() {
  return (
    <section
      id={sectionIds.testimonials}
      className="section relative bg-ink-900"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Testimonials"
          title={<span id="testimonials-heading">Loved by 12,000+ Homes</span>}
          description="Discerning homeowners, hoteliers, and designers on why AUTOBREZ became the quiet centrepiece of their spaces."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-glass">
                <div aria-label="5 out of 5 stars" className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <span key={s} aria-hidden>★</span>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cream/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-sm font-semibold text-gold ring-1 ring-gold/30"
                  >
                    {t.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-cream">
                      {t.name}
                    </span>
                    <span className="text-xs text-cream/55">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
