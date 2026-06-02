"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface ParallaxProps {
  children: ReactNode;
  /**
   * Total travel in pixels across the element's scroll pass. Positive moves
   * the layer down (slower than scroll → recedes); negative moves it up.
   */
  offset?: number;
  className?: string;
  /** Render tag. Defaults to a div. */
  as?: "div" | "span";
  /** Set true for decorative layers so it's hidden from assistive tech. */
  ariaHidden?: boolean;
  style?: React.CSSProperties;
}

/**
 * Scroll-linked parallax wrapper. Maps the element's progress through the
 * viewport to a vertical translate for cinematic depth. GPU-only transforms
 * keep it cheap; honors prefers-reduced-motion by rendering statically.
 */
export function Parallax({
  children,
  offset = 60,
  className,
  as = "div",
  ariaHidden,
  style,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} aria-hidden={ariaHidden} style={style}>
        {children}
      </Tag>
    );
  }

  const MotionTag = as === "span" ? motion.span : motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      aria-hidden={ariaHidden}
      style={{ ...style, y, willChange: "transform" }}
    >
      {children}
    </MotionTag>
  );
}
