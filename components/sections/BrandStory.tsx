import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const milestones = [
  {
    year: "2014",
    title: "A Quiet Obsession",
    body: "Founded by a team of automation engineers and interior designers determined to make window automation truly silent — and truly beautiful.",
  },
  {
    year: "2017",
    title: "The Whisper Motor",
    body: "We engineered our signature sub-30dB motor, eliminating the hum that defined the category and setting a new benchmark for luxury.",
  },
  {
    year: "2020",
    title: "One App, Every Room",
    body: "Launched the AUTOBREZ app with scene scheduling, sun-tracking, and voice assistants — automation that anticipates your day.",
  },
  {
    year: "2023",
    title: "Matter Certified",
    body: "Among the first in the category to ship Matter-native hardware, future-proofing every installation for the connected home.",
  },
  {
    year: "2026",
    title: "12,000 Homes & Counting",
    body: "Today AUTOBREZ dresses windows across luxury residences, hospitality, and flagship commercial spaces worldwide.",
  },
];

export function BrandStory() {
  return (
    <section
      id={sectionIds.story}
      className="section relative bg-ink-900"
      aria-labelledby="story-heading"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Our Story"
          title={<span id="story-heading">A Decade Perfecting the Art of Effortless Light</span>}
          description="From a single whisper-quiet motor to thousands of intelligent homes — AUTOBREZ has always believed luxury should be felt, not heard."
        />

        <div className="relative mt-16">
          {/* Vertical timeline spine */}
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-gold/0 via-gold/50 to-gold/0 md:left-1/2"
          />

          <ol className="flex flex-col gap-10">
            {milestones.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <li key={m.year} className="relative md:grid md:grid-cols-2 md:gap-12">
                  {/* Node */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-gold md:left-1/2"
                  />
                  <Reveal
                    direction={left ? "right" : "left"}
                    className={`ml-10 md:ml-0 ${
                      left
                        ? "md:col-start-1 md:pr-4 md:text-right"
                        : "md:col-start-2 md:pl-4"
                    }`}
                  >
                    <div className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-gold/40">
                      <span className="font-display text-3xl font-bold text-gradient-gold">
                        {m.year}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-cream">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cream/65">
                        {m.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
