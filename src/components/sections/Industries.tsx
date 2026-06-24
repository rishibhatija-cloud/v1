"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  Sparkles,
  Building2,
  GraduationCap,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { industries } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { EASE_PREMIUM } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  rocket: Rocket,
  sparkles: Sparkles,
  building: Building2,
  graduation: GraduationCap,
  globe: Globe,
};

export function Industries() {
  return (
    <section id="industries" className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-14 max-w-2xl">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
            Industries
          </span>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            Built for Every Sector We Serve
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#444444] sm:text-lg">
            From pre-seed startups to listed enterprises — tailored media strategies across every industry we cover.
          </p>
        </ScrollReveal>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-5 lg:overflow-visible">
          {industries.map((industry, i) => {
            const Icon = iconMap[industry.icon];
            return (
              <ScrollReveal
                key={industry.title}
                delay={i * 0.06}
                className="w-[260px] shrink-0 snap-start lg:w-auto"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
                >
                  <div
                    className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ backgroundColor: industry.accent }}
                  />
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[#111111] transition-colors duration-300 group-hover:bg-[#D71920] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#111111]">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#444444]">
                    {industry.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
