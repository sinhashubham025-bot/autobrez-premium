import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows = [
  { feature: "Motor noise level", autobrez: "Sub-30dB whisper", others: "Audible hum (40dB+)" },
  { feature: "Smart-home protocol", autobrez: "Matter, HomeKit, Alexa, Google", others: "Single ecosystem, often locked" },
  { feature: "Fabric & finish range", autobrez: "300+ designer textiles", others: "Limited stock options" },
  { feature: "Installation", autobrez: "White-glove, measured to mm", others: "DIY or generic fitter" },
  { feature: "Warranty", autobrez: "5-year motor + lifetime service", others: "1–2 years" },
  { feature: "Battery life", autobrez: "Months per charge", others: "Weeks, frequent recharging" },
  { feature: "App experience", autobrez: "Scenes, sun-tracking, schedules", others: "Basic open/close" },
];

export function WhyAutobrez() {
  return (
    <section
      id={sectionIds.why}
      className="section relative bg-ink-800"
      aria-labelledby="why-heading"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Why AUTOBREZ"
          title={<span id="why-heading">The Difference Is in the Detail</span>}
          description="Compare AUTOBREZ to ordinary motorized window solutions — the gap is exactly where luxury lives."
        />

        <Reveal className="mt-14 overflow-hidden rounded-2xl border border-white/10">
          {/* Header row */}
          <div className="grid grid-cols-3 bg-ink-900/60 text-sm font-semibold">
            <div className="px-4 py-4 text-cream/60 sm:px-6">Feature</div>
            <div className="flex items-center gap-2 border-x border-white/10 bg-gold/10 px-4 py-4 text-gold sm:px-6">
              AUTOBREZ
            </div>
            <div className="px-4 py-4 text-cream/60 sm:px-6">Others</div>
          </div>

          {/* Body rows */}
          <div className="divide-y divide-white/10">
            {rows.map((r) => (
              <div
                key={r.feature}
                className="grid grid-cols-3 text-sm transition-colors hover:bg-white/[0.02]"
              >
                <div className="px-4 py-4 font-medium text-cream/80 sm:px-6">
                  {r.feature}
                </div>
                <div className="flex items-start gap-2 border-x border-white/10 bg-gold/[0.06] px-4 py-4 text-cream sm:px-6">
                  <span aria-hidden className="mt-0.5 text-gold">✓</span>
                  <span>{r.autobrez}</span>
                </div>
                <div className="flex items-start gap-2 px-4 py-4 text-cream/55 sm:px-6">
                  <span aria-hidden className="mt-0.5 text-cream/30">✕</span>
                  <span>{r.others}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
