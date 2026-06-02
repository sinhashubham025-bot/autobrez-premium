"use client";

import { motion, useReducedMotion, type Variant } from "framer-motion";
import type { ComponentType, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  /** Direction the content travels in from. */
  direction?: Direction;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Animation duration in seconds. */
  duration?: number;
  className?: string;
  /** Render as a specific tag wrapper (defaults to div). */
  as?: "div" | "section" | "li" | "span" | "article";
  once?: boolean;
}

const offset = 28;

// Map tag name → motion component. Typed loosely to avoid a union explosion
// from indexing `motion[as]` directly.
const motionTags: Record<NonNullable<RevealProps["as"]>, ComponentType<any>> = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  span: motion.span,
  article: motion.article,
};

function hidden(direction: Direction): Variant {
  switch (direction) {
    case "up":
      return { opacity: 0, y: offset };
    case "down":
      return { opacity: 0, y: -offset };
    case "left":
      return { opacity: 0, x: offset };
    case "right":
      return { opacity: 0, x: -offset };
    default:
      return { opacity: 0 };
  }
}

/**
 * Scroll-triggered reveal. Honors prefers-reduced-motion by rendering content
 * immediately with no transform.
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className,
  as = "div",
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motionTags[as];

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={hidden(direction)}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </MotionTag>
  );
}
