"use client";

import { motion } from "framer-motion";
import { wordAnimate, wordInitial, wordRevealTransition } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsClient } from "@/hooks/useIsClient";

export function WordReveal({
  text,
  as: Tag = "h1",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const isClient = useIsClient();
  const words = text.split(" ");

  if (reduced || !isClient) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={wordInitial}
          animate={wordAnimate}
          transition={wordRevealTransition(i)}
          className="inline-block mr-[0.28em] last:mr-0"
          style={{ willChange: "transform, opacity, filter" }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
