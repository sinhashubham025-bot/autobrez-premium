/**
 * Central site configuration — brand constants shared across the UI,
 * SEO metadata, and structured data. Single source of truth so contact
 * details / URLs are edited in exactly one place.
 */
export const siteConfig = {
  name: "AUTOBREZ",
  tagline: "Luxury, Automated.",
  title: "AUTOBREZ — Premium Smart Motorized Curtains & Blinds",
  description:
    "AUTOBREZ crafts whisper-quiet smart motorized curtains and blinds for discerning homes. App, voice, and scene control with a lifetime of effortless luxury. Book a complimentary consultation.",
  url: "https://autobrez.com",
  locale: "en_IN",
  // Demo/placeholder contact details.
  phoneDisplay: "+91 98765 43210",
  phoneE164: "+919876543210",
  whatsappNumber: "919876543210",
  whatsappMessage:
    "Hello AUTOBREZ! I'd like to know more about your smart motorized curtains and blinds.",
  email: "concierge@autobrez.com",
  address: {
    street: "AUTOBREZ Experience Centre, Worli",
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400018",
    country: "IN",
  },
  social: {
    instagram: "https://instagram.com/autobrez",
    linkedin: "https://linkedin.com/company/autobrez",
    youtube: "https://youtube.com/@autobrez",
  },
} as const;

/** Anchor IDs used for in-page navigation. */
export const sectionIds = {
  hero: "home",
  story: "story",
  smartLiving: "smart-living",
  products: "products",
  why: "why-autobrez",
  integrations: "integrations",
  gallery: "gallery",
  testimonials: "testimonials",
  warranty: "warranty",
  lead: "consultation",
} as const;

/** Build a wa.me deep link with a prefilled message. */
export function whatsappLink(): string {
  const text = encodeURIComponent(siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
