"use client";

import { motion } from "framer-motion";
import { Trophy, Search, Target, Zap, ArrowUpRight, type LucideIcon } from "lucide-react";
import { whyPRContent, whyPRCards } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { EASE_PREMIUM } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  search: Search,
  target: Target,
  zap: Zap,
};

export function WhyPR() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#f5f5f5] px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-16 grid items-end gap-6 md:grid-cols-[1fr_auto] md:mb-24">
          <div>
            <ScrollReveal>
              <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
                Why It Matters
              </span>
            </ScrollReveal>
            <ScrollWordReveal
              text={whyPRContent.title}
              as="h2"
              className="max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl"
            />
          </div>
          <ScrollReveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-[#444444]">
              Earned media compounds — every credible placement builds authority, links, and trust that paid ads simply can&apos;t buy.
            </p>
          </ScrollReveal>
        </div>

        {/* Large editorial rows — one benefit per full-width row */}
        <div className="flex flex-col">
          {whyPRCards.map((card, i) => {
            const Icon = iconMap[card.icon];
            const featured = i === 0;

            return (
              <ScrollReveal key={card.title} delay={i * 0.06}>
                <motion.div
                  whileHover="hover"
                  className={`group relative grid items-center gap-6 border-t border-[#111111]/10 py-10 sm:grid-cols-[auto_1fr_auto] sm:gap-10 sm:py-12 ${
                    i === whyPRCards.length - 1 ? "border-b" : ""
                  }`}
                >
                  {/* Big index + icon */}
                  <div className="flex items-center gap-6">
                    <span className="font-display text-2xl font-semibold tabular-nums text-[#111111]/20 transition-colors group-hover:text-[#D71920] sm:text-3xl">
                      0{i + 1}
                    </span>
                    <motion.span
                      variants={{ hover: { scale: 1.08, rotate: -4 } }}
                      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl sm:h-16 sm:w-16 ${
                        featured
                          ? "bg-[#D71920] text-white shadow-[0_14px_30px_-8px_rgba(215,25,32,0.55)]"
                          : "bg-[#111111] text-white transition-colors group-hover:bg-[#D71920]"
                      }`}
                    >
                      <Icon size={26} />
                    </motion.span>
                  </div>

                  {/* Title + description, large scale */}
                  <div className="max-w-3xl">
                    <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-3xl lg:text-[2.5rem]">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-[#444444] sm:text-lg">
                      {card.description}
                    </p>
                  </div>

                  {/* Trailing arrow that slides on hover */}
                  <motion.span
                    variants={{ hover: { x: 6, y: -6 } }}
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="hidden h-12 w-12 items-center justify-center rounded-full border border-[#111111]/15 text-[#D71920] transition-colors group-hover:border-[#D71920] group-hover:bg-[#D71920] group-hover:text-white sm:flex"
                  >
                    <ArrowUpRight size={22} />
                  </motion.span>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
