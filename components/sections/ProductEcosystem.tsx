import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const products = [
  {
    name: "AUTOBREZ Drape",
    tagline: "Motorized Curtains",
    body: "Floor-to-ceiling fabric drapes on a silent track. Bespoke to any width, with hundreds of designer textiles.",
    tag: "Bestseller",
    variant: 0,
  },
  {
    name: "AUTOBREZ Roller",
    tagline: "Smart Roller Blinds",
    body: "Sleek, minimal roller blinds with light-filtering to full-blackout options for bedrooms and media rooms.",
    tag: "Blackout",
    variant: 4,
  },
  {
    name: "AUTOBREZ Sheer",
    tagline: "Zebra / Sheer Blinds",
    body: "Dual-layer sheer blinds that dial daylight from soft diffusion to clear view with millimetre precision.",
    tag: "Daylight",
    variant: 1,
  },
  {
    name: "AUTOBREZ Hub",
    tagline: "Control Hub & Keypad",
    body: "The brain of your home — Matter-ready hub plus a tactile brass keypad for scenes at your fingertips.",
    tag: "Matter",
    variant: 5,
  },
];

export function ProductEcosystem() {
  return (
    <section
      id={sectionIds.products}
      className="section relative bg-ink-900"
      aria-labelledby="products-heading"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Product Ecosystem"
          title={<span id="products-heading">One Family. Every Window. Total Harmony.</span>}
          description="Mix and match curtains, blinds, and controls — all speaking the same intelligent language, all installed white-glove."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.1}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-800 transition-all duration-300 hover:border-gold/40 hover:shadow-glass">
                <div className="relative">
                  <PlaceholderImage
                    variant={p.variant}
                    slats
                    rounded={false}
                    label={p.tagline}
                    className="h-56 w-full transition-transform duration-500 group-hover:scale-[1.03] sm:h-64"
                  />
                  <span className="absolute right-4 top-4 rounded-full border border-gold/40 bg-ink-900/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-luxe text-gold backdrop-blur">
                    {p.tag}
                  </span>
                </div>
                <div className="p-7">
                  <p className="text-xs font-medium uppercase tracking-luxe text-gold">
                    {p.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-cream">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">
                    {p.body}
                  </p>
                  <a
                    href={`#${sectionIds.lead}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-gold-light"
                  >
                    Configure this
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
