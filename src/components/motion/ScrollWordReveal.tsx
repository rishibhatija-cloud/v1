"use client";

import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Editorial "manifesto" text whose words scrub from a soft tint to solid ink
 * as the block travels through the viewport. This scroll-linked resolve is the
 * signature moment that separates a crafted page from a generic fade-up.
 */
export function ScrollWordReveal({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const words = text.split(" ");
  const [lit, setLit] = useState(reduced ? words.length : 0);

  // Track the element as it crosses the middle band of the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (reduced) return;
    setLit(Math.round(p * words.length));
  });

  return (
    <div ref={ref}>
      <Tag className={className}>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            data-lit={i < lit}
            className="scrub-word inline-block"
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </Tag>
    </div>
  );
}
