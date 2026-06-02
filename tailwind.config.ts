import type { Config } from "tailwindcss";

/**
 * AUTOBREZ luxury theme.
 * Palette: deep black / charcoal with champagne-gold accents.
 * Typography: Playfair Display (display) + Inter (body) — wired via next/font
 * CSS variables in app/layout.tsx.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0a0a0b",
          900: "#0a0a0b",
          800: "#121214",
          700: "#1a1a1d",
          600: "#26262b",
        },
        charcoal: {
          DEFAULT: "#1c1c1f",
          light: "#2a2a2e",
        },
        gold: {
          DEFAULT: "#c9a14a",
          light: "#e6c878",
          dark: "#a67c2e",
          50: "#faf4e4",
        },
        cream: "#f5f1e8",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #e6c878 0%, #c9a14a 45%, #a67c2e 100%)",
        // Wider stops so the gradient can be animated (background-size: 200%).
        "gold-sheen":
          "linear-gradient(110deg, #a67c2e 0%, #e6c878 25%, #fff4d6 50%, #e6c878 75%, #a67c2e 100%)",
        "ink-radial":
          "radial-gradient(ellipse at top, #1a1a1d 0%, #0a0a0b 60%)",
        "champagne-glow":
          "radial-gradient(60% 50% at 50% 0%, rgba(201,161,74,0.16) 0%, transparent 70%)",
        "hero-fade":
          "linear-gradient(180deg, rgba(10,10,11,0.35) 0%, rgba(10,10,11,0.65) 55%, rgba(10,10,11,0.95) 100%)",
      },
      boxShadow: {
        gold: "0 10px 40px -10px rgba(201,161,74,0.45)",
        "gold-sm": "0 4px 18px -6px rgba(201,161,74,0.4)",
        "gold-lg": "0 24px 70px -20px rgba(201,161,74,0.55)",
        glass: "0 8px 32px rgba(0,0,0,0.45)",
        "glass-lg": "0 24px 64px -12px rgba(0,0,0,0.6)",
        "inner-line": "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      letterSpacing: {
        luxe: "0.22em",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "gold-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.75", transform: "scale(1.06)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.7s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "gold-pan": "gold-pan 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
