import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const promises = [
  {
    icon: "🛡️",
    title: "5-Year Motor Warranty",
    body: "Every AUTOBREZ motor is covered for five full years — parts and labour, no fine print.",
  },
  {
    icon: "♾️",
    title: "Lifetime Priority Service",
    body: "Free firmware updates and priority concierge support for the lifetime of your installation.",
  },
  {
    icon: "🧰",
    title: "White-Glove Install",
    body: "Certified technicians measure, install, and calibrate every track to the millimetre.",
  },
  {
    icon: "⚡",
    title: "48-Hour Response",
    body: "Should you ever need us, our service team responds within 48 hours, guaranteed.",
  },
];

export function Warranty() {
  return (
    <section
      id={sectionIds.warranty}
      className="section relative bg-ink-800"
      aria-labelledby="warranty-heading"
    >
      <div className="container-luxe">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="Warranty & Service"
            title={<span id="warranty-heading">Bought Once. Cared for Always.</span>}
            description="Luxury isn't just the unboxing — it's the decade after. AUTOBREZ backs every installation with industry-leading coverage and a service promise that never expires."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-gold/40">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-2xl ring-1 ring-gold/20"
                  >
                    {p.icon}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-cream">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
