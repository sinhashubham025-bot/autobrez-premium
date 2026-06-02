"use client";

import { motion, useReducedMotion } from "framer-motion";
import { sectionIds, whatsappLink } from "@/lib/site";
import { Parallax } from "@/components/ui/Parallax";

const trustBadges = [
  { value: "12,000+", label: "Homes Automated" },
  { value: "4.9★", label: "Avg. Client Rating" },
  { value: "5-Yr", label: "Motor Warranty" },
  { value: "Matter", label: "Certified" },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id={sectionIds.hero}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Cinematic background layers */}
      <div
        aria-hidden
        className="absolute inset-0 bg-ink-radial"
        style={{
          backgroundImage:
            "radial-gradient(120% 90% at 70% 10%, rgba(201,161,74,0.18) 0%, transparent 45%), linear-gradient(160deg, #121214 0%, #0a0a0b 55%, #0a0a0b 100%)",
        }}
      />
      {/* Ambient champagne glow — drifts slowly as you scroll. */}
      <Parallax
        ariaHidden
        offset={70}
        className="glow-gold right-[8%] top-[14%] h-72 w-72 animate-pulse-glow sm:h-96 sm:w-96"
      >
        <span className="sr-only" />
      </Parallax>
      {/* Stylized curtain slats — recede on scroll for depth. */}
      <Parallax
        ariaHidden
        offset={90}
        className="absolute inset-y-0 right-0 w-1/2 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0px, transparent 26px, rgba(201,161,74,0.5) 27px, transparent 29px)",
          maskImage: "linear-gradient(90deg, transparent, black 60%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 60%)",
        }}
      >
        <span className="sr-only" />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-hero-fade" />

      <div className="container-luxe relative z-10 px-6 pt-28 lg:px-12">
        <div className="max-w-3xl">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Smart Motorized Curtains &amp; Blinds
          </motion.span>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-5 text-balance font-display text-4xl font-bold leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
          >
            Let Light Move{" "}
            <span className="text-gradient-gold">to Your Mood.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75"
          >
            AUTOBREZ transforms everyday windows into whisper-quiet,
            intelligent experiences — controlled by app, voice, or a single
            elegant gesture. This is luxury, automated.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href={`#${sectionIds.lead}`} className="btn-gold">
              Book a Free Consultation
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Talk on WhatsApp
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-14 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4"
          >
            {trustBadges.map((b) => (
              <div
                key={b.label}
                className="flex flex-col gap-1 bg-ink-900/40 px-5 py-5 text-center backdrop-blur-sm"
              >
                <dt className="font-display text-2xl font-bold text-gold">
                  {b.value}
                </dt>
                <dd className="text-xs font-medium uppercase tracking-wide text-cream/55">
                  {b.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/40 md:flex"
      >
        <span className="text-[10px] uppercase tracking-luxe">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-cream/25 p-1">
          <span className="h-2 w-1 animate-float rounded-full bg-gold" />
        </span>
      </div>
    </section>
  );
}
