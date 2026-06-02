import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const platforms = [
  { name: "Matter", short: "M" },
  { name: "Apple HomeKit", short: "" },
  { name: "Amazon Alexa", short: "A" },
  { name: "Google Home", short: "G" },
  { name: "Samsung SmartThings", short: "S" },
  { name: "Zigbee", short: "Z" },
  { name: "Wi-Fi", short: "Wi" },
  { name: "IFTTT", short: "If" },
];

export function Integrations() {
  return (
    <section
      id={sectionIds.integrations}
      className="section relative overflow-hidden bg-ink-900"
      aria-labelledby="integrations-heading"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Smart-Home Integrations"
          title={<span id="integrations-heading">Plays Beautifully With Your Whole Home</span>}
          description="AUTOBREZ sits at the centre of your connected home, speaking every major protocol so your windows join the same routines as your lights, locks, and climate."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Hub diagram */}
          <Reveal direction="right" className="flex justify-center">
            <div className="relative aspect-square w-full max-w-md">
              {/* Orbit rings */}
              <div aria-hidden className="absolute inset-0 rounded-full border border-white/10" />
              <div aria-hidden className="absolute inset-[14%] rounded-full border border-white/10" />
              <div aria-hidden className="absolute inset-[28%] rounded-full border border-gold/20" />

              {/* Center hub */}
              <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gold-gradient text-center shadow-gold">
                <span className="font-display text-lg font-bold text-ink-900">
                  AUTOBREZ
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-luxe text-ink-900/70">
                  Hub
                </span>
              </div>

              {/* Orbiting nodes */}
              {platforms.map((p, i) => {
                const angle = (i / platforms.length) * 2 * Math.PI;
                const radius = 44; // % from center
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return (
                  <div
                    key={p.name}
                    className="absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink-800 text-xs font-semibold text-cream/80 shadow-glass"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    title={p.name}
                  >
                    <span aria-hidden>{p.short || p.name.slice(0, 2)}</span>
                    <span className="sr-only">{p.name}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Platform list */}
          <Reveal direction="left">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
              {platforms.map((p) => (
                <li
                  key={p.name}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-gold/40"
                >
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-sm font-bold text-gold"
                  >
                    {p.short || p.name.slice(0, 1)}
                  </span>
                  <span className="text-sm font-medium text-cream/85">
                    {p.name}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-cream/60">
              No walled gardens. Add AUTOBREZ to existing routines or build new
              ones — your home, your rules.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
