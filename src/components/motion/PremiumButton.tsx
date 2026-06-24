"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_PREMIUM } from "@/lib/motion";

export function PremiumButton({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}) {
  const base =
    "group inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920] focus-visible:ring-offset-2";

  const variants = {
    primary: "bg-[#D71920] text-white hover:bg-[#b9151b]",
    secondary: "bg-[#111111] text-white hover:bg-[#333333]",
    outline:
      "border border-[#111111]/20 bg-transparent text-[#111111] hover:border-[#D71920] hover:text-[#D71920]",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  // One label + arrow unit; rendered twice and rolled vertically on hover.
  const content = (
    <span className="flex items-center gap-2">
      <span>{children}</span>
      <ArrowRight size={16} aria-hidden />
    </span>
  );

  // Vertical roll: the visible [text + arrow] slides up and out of the masked
  // box while an identical copy rises from below into place (Framer-style).
  const roll =
    "[grid-area:1/1] transition-transform duration-[450ms] ease-[cubic-bezier(0.44,0,0.56,1)]";
  const inner = (
    <span className="grid overflow-hidden">
      <span className={`${roll} group-hover:-translate-y-full`}>{content}</span>
      <span aria-hidden className={`${roll} translate-y-full group-hover:translate-y-0`}>
        {content}
      </span>
    </span>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2, ease: EASE_PREMIUM }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE_PREMIUM }}
    >
      {inner}
    </motion.button>
  );
}
