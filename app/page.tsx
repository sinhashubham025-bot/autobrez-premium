import { Hero } from "@/components/sections/Hero";
import { BrandStory } from "@/components/sections/BrandStory";
import { SmartLiving } from "@/components/sections/SmartLiving";
import { ProductEcosystem } from "@/components/sections/ProductEcosystem";
import { WhyAutobrez } from "@/components/sections/WhyAutobrez";
import { Integrations } from "@/components/sections/Integrations";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Warranty } from "@/components/sections/Warranty";
import { LeadForm } from "@/components/sections/LeadForm";

/**
 * AUTOBREZ single landing page — cinematic sections assembled in narrative
 * order from hero through the lead-capture form. Shared chrome (header,
 * footer, WhatsApp) lives in app/layout.tsx.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStory />
      <SmartLiving />
      <ProductEcosystem />
      <WhyAutobrez />
      <Integrations />
      <Gallery />
      <Testimonials />
      <Warranty />
      <LeadForm />
    </>
  );
}
