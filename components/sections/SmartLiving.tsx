import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  {
    icon: "☀️",
    title: "Sun-Tracking Automation",
    body: "Curtains follow the sun automatically — protecting interiors from glare and heat while flooding rooms with perfect daylight.",
  },
  {
    icon: "🎬",
    title: "One-Touch Scenes",
    body: "Movie night, morning rise, dinner ambiance. Compose lighting moods that adjust every window in a single elegant tap.",
  },
  {
    icon: "🗣️",
    title: "Voice & App Control",
    body: "“Alexa, close the living room blinds.” Control from anywhere via the AUTOBREZ app, your voice, or wall keypad.",
  },
  {
    icon: "🔇",
    title: "Whisper-Quiet Motors",
    body: "Our signature sub-30dB drive glides curtains open so softly you'll forget the technology is even there.",
  },
  {
    icon: "🔋",
    title: "Months of Battery",
    body: "Rechargeable lithium motors run for months on a charge — or hardwire for a truly invisible, maintenance-free setup.",
  },
  {
    icon: "🛡️",
    title: "Privacy On Schedule",
    body: "Set windows to close at dusk and open at dawn, simulating presence while you travel for effortless security.",
  },
];

export function SmartLiving() {
  return (
    <section
      id={sectionIds.smartLiving}
      className="section relative overflow-hidden bg-ink-800"
      aria-labelledby="smart-living-heading"
    >
      <div
        aria-hidden
        className="glow-gold left-1/2 top-0 h-64 w-[34rem] max-w-[80vw] -translate-x-1/2 opacity-50"
      />
      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Smart Living"
          title={<span id="smart-living-heading">Intelligence Woven Into Every Window</span>}
          description="AUTOBREZ doesn't just move fabric — it choreographs light, privacy, and comfort around the rhythm of your life."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <article className="card-luxe group h-full p-7">
                <span
                  aria-hidden
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-2xl ring-1 ring-gold/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold/20 group-hover:ring-gold/40"
                >
                  {f.icon}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-cream">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
