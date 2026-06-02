"use client";

import { useEffect, useState } from "react";
import { sectionIds, siteConfig } from "@/lib/site";

const navLinks = [
  { label: "Story", href: `#${sectionIds.story}` },
  { label: "Smart Living", href: `#${sectionIds.smartLiving}` },
  { label: "Products", href: `#${sectionIds.products}` },
  { label: "Gallery", href: `#${sectionIds.gallery}` },
  { label: "Reviews", href: `#${sectionIds.testimonials}` },
];

/**
 * Sticky site header. Transparent over the hero, glassy on scroll. Includes the
 * primary "Book Consultation" CTA and an accessible mobile menu.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong border-b border-white/10 py-3 shadow-glass"
          : "border-b border-transparent py-5"
      }`}
    >
      <div className="container-luxe flex items-center justify-between px-6 lg:px-12">
        <a
          href={`#${sectionIds.hero}`}
          className="group flex items-baseline gap-0.5 font-display text-2xl font-bold tracking-wide text-cream"
          aria-label={`${siteConfig.name} home`}
        >
          AUTO
          <span className="text-gradient-gold">BREZ</span>
        </a>

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream/75 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`#${sectionIds.lead}`}
            className="btn-gold hidden sm:inline-flex"
          >
            Book Consultation
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`glass-strong overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="container-luxe flex flex-col gap-1 px-6 py-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-cream/80 transition-colors hover:bg-white/5 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`#${sectionIds.lead}`}
            onClick={() => setOpen(false)}
            className="btn-gold mt-2 w-full"
          >
            Book Consultation
          </a>
        </nav>
      </div>
    </header>
  );
}
