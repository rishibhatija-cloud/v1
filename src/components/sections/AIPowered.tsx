"use client";

import { motion } from "framer-motion";
import { Map, PenLine, BarChart3, Sparkles, type LucideIcon } from "lucide-react";
import { aiContent, aiFeatures } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AIDashboard } from "@/components/visuals/AIDashboard";
import { EASE_PREMIUM } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  map: Map,
  pen: PenLine,
  chart: BarChart3,
};

export function AIPowered() {
  return (
    <section className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <ScrollReveal>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
              <Sparkles size={14} /> AI-Powered
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-[2.75rem]">
              {aiContent.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#444444] sm:text-lg">
              {aiContent.intro}
            </p>
          </ScrollReveal>

          <div className="mt-10 space-y-3">
            {aiFeatures.map((feature, i) => {
              const Icon = iconMap[feature.icon];
              return (
                <ScrollReveal key={feature.title} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                    className="card-elevated group flex gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 transition-colors hover:border-[#D71920]/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D71920]/10 text-[#D71920] transition-colors group-hover:bg-[#D71920] group-hover:text-white">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#111111]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#444444]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={0.3} className="mt-8">
            <div className="flex items-start gap-3 rounded-2xl bg-[#111111] p-5 text-white">
              <span className="mt-0.5 rounded-full bg-[#D71920] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                Result
              </span>
              <p className="font-display text-base font-medium leading-relaxed">
                {aiContent.result}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <AIDashboard />
        </ScrollReveal>
      </div>
    </section>
  );
}
