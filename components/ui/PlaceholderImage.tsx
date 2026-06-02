import type { CSSProperties } from "react";

interface PlaceholderImageProps {
  /** Picks a deterministic gradient palette. */
  variant?: number;
  /** Optional caption rendered subtly in the corner. */
  label?: string;
  /** Show stylized vertical "curtain/blind" slats overlay. */
  slats?: boolean;
  className?: string;
  rounded?: boolean;
  style?: CSSProperties;
}

// Curated luxe gradient palettes (charcoal → warm tone) for premium placeholders.
const palettes = [
  ["#1a1a1d", "#3a2f1c", "#c9a14a"],
  ["#0e1116", "#1c2630", "#5b7a8c"],
  ["#1a1416", "#3a2230", "#9a6a78"],
  ["#101814", "#1f2e26", "#6f9a82"],
  ["#16110e", "#2e2018", "#b88a5a"],
  ["#0d0d10", "#222230", "#8a86b8"],
];

/**
 * Lightweight, dependency-free premium image placeholder. Renders a layered
 * CSS gradient with an optional slat overlay to evoke window treatments —
 * swap for real <Image> assets in production.
 */
export function PlaceholderImage({
  variant = 0,
  label,
  slats = false,
  className = "",
  rounded = true,
  style,
}: PlaceholderImageProps) {
  const [a, b, c] = palettes[variant % palettes.length];

  const background = `radial-gradient(120% 120% at 75% 15%, ${c}33 0%, transparent 45%), linear-gradient(150deg, ${a} 0%, ${b} 60%, ${a} 100%)`;

  return (
    <div
      role="img"
      aria-label={label ?? "AUTOBREZ premium interior visual"}
      className={`relative overflow-hidden ${rounded ? "rounded-2xl" : ""} ${className}`}
      style={{ background, ...style }}
    >
      {/* Soft accent glow */}
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ background: `${c}40` }}
      />
      {/* Vertical slat overlay for curtain/blind feel */}
      {slats ? (
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, ${c}00 0px, ${c}00 18px, ${c} 19px, ${c}00 20px)`,
          }}
        />
      ) : null}
      {/* Subtle grain / vignette */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 0%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      {label ? (
        <span className="absolute bottom-3 left-4 text-[10px] font-medium uppercase tracking-luxe text-cream/50">
          {label}
        </span>
      ) : null}
    </div>
  );
}
