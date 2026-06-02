import { sectionIds, siteConfig, whatsappLink } from "@/lib/site";

const explore = [
  { label: "Brand Story", href: `#${sectionIds.story}` },
  { label: "Smart Living", href: `#${sectionIds.smartLiving}` },
  { label: "Product Ecosystem", href: `#${sectionIds.products}` },
  { label: "Why AUTOBREZ", href: `#${sectionIds.why}` },
  { label: "Gallery", href: `#${sectionIds.gallery}` },
];

const support = [
  { label: "Integrations", href: `#${sectionIds.integrations}` },
  { label: "Warranty & Service", href: `#${sectionIds.warranty}` },
  { label: "Testimonials", href: `#${sectionIds.testimonials}` },
  { label: "Book Consultation", href: `#${sectionIds.lead}` },
];

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-ink-800">
      <div className="container-luxe px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="font-display text-2xl font-bold text-cream">
              AUTO<span className="text-gradient-gold">BREZ</span>
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              {siteConfig.tagline} Whisper-quiet smart motorized curtains and
              blinds, crafted for the world&apos;s most discerning homes.
            </p>
            <div className="mt-2 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AUTOBREZ on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <span aria-hidden className="text-sm font-semibold">Ig</span>
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AUTOBREZ on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <span aria-hidden className="text-sm font-semibold">In</span>
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AUTOBREZ on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <span aria-hidden className="text-sm font-semibold">Yt</span>
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore" className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-luxe text-gold">
              Explore
            </h3>
            {explore.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-cream/65 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Support */}
          <nav aria-label="Support" className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-luxe text-gold">
              Support
            </h3>
            {support.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-cream/65 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-luxe text-gold">
              Contact
            </h3>
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="text-sm text-cream/65 transition-colors hover:text-gold"
            >
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-cream/65 transition-colors hover:text-gold"
            >
              {siteConfig.email}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cream/65 transition-colors hover:text-gold"
            >
              WhatsApp Concierge
            </a>
            <p className="mt-1 text-sm leading-relaxed text-cream/50">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}, {siteConfig.address.region}{" "}
              {siteConfig.address.postalCode}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <a href="#" className="transition-colors hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
