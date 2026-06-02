import { sectionIds } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Parallax } from "@/components/ui/Parallax";

const projects = [
  { label: "Penthouse · Mumbai", variant: 0, span: "sm:col-span-2 sm:row-span-2" },
  { label: "Boutique Hotel · Goa", variant: 1, span: "" },
  { label: "Villa · Bengaluru", variant: 4, span: "" },
  { label: "Media Room · Delhi", variant: 5, span: "" },
  { label: "Skyline Loft · Dubai", variant: 2, span: "sm:col-span-2" },
  { label: "Spa Suite · Udaipur", variant: 3, span: "" },
];

export function Gallery() {
  return (
    <section
      id={sectionIds.gallery}
      className="section relative bg-ink-800"
      aria-labelledby="gallery-heading"
    >
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Project Gallery"
          title={<span id="gallery-heading">Light, Dressed Beautifully</span>}
          description="A glimpse of AUTOBREZ installations across luxury residences and hospitality — every project measured, tailored, and installed to perfection."
        />

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[210px] sm:grid-cols-3 lg:grid-cols-4">
          {projects.map((p, i) => (
            <Reveal
              key={p.label}
              delay={(i % 4) * 0.06}
              className={`group ${p.span}`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl ring-1 ring-white/5 transition-shadow duration-300 group-hover:shadow-glass-lg group-hover:ring-gold/30">
                <Parallax
                  ariaHidden
                  offset={18}
                  className="h-[120%] w-full -translate-y-[8%]"
                >
                  <PlaceholderImage
                    variant={p.variant}
                    slats
                    rounded={false}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </Parallax>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/10 to-transparent opacity-90"
                />
                <span className="absolute bottom-4 left-4 text-sm font-semibold text-cream drop-shadow-lg transition-transform duration-300 group-hover:translate-x-1">
                  {p.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
