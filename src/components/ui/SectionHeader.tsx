"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
}: {
  badge?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClass =
    align === "center"
      ? "text-center mx-auto max-w-3xl"
      : "text-left max-w-2xl";

  return (
    <ScrollReveal className={`mb-14 md:mb-20 ${alignClass}`}>
      {badge && (
        <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-[#444444] sm:text-lg">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
