"use client";

import { motion } from "framer-motion";
import { Building2, Layers, Newspaper, type LucideIcon } from "lucide-react";
import { proofContent, proofStats } from "@/lib/content";
import { Counter } from "@/components/motion/Counter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { EASE_PREMIUM } from "@/lib/motion";

const statMeta: { icon: LucideIcon; context: string }[] = [
  {
    icon: Building2,
    context:
      "From early-stage startups to established enterprises, brands trust us to carry their story.",
  },
  {
    icon: Layers,
    context:
      "Tech, finance, lifestyle, education, healthcare and more — coverage tuned to every vertical.",
  },
  {
    icon: Newspaper,
    context:
      "A vetted network of business, regional, and national publications with real editorial reach.",
  },
];

export function TrustSection() {
  return (
    <section id="network" className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        {/* Header — large, left-aligned editorial intro */}
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1fr_auto] md:mb-20">
          <ScrollReveal>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
              Proof &amp; Reach
            </span>
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              {proofContent.title}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-[#444444]">
              {proofContent.description}
            </p>
          </ScrollReveal>
        </div>

        {/* Giant full-width stat rows — one number per row, editorial scale */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {proofStats.map((stat, i) => {
            const meta = statMeta[i];
            const Icon = meta.icon;
            const featured = i === 0;

            return (
              <ScrollReveal key={stat.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                  className={`group relative grid items-center gap-8 overflow-hidden rounded-[28px] px-7 py-10 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:px-12 sm:py-14 lg:px-16 ${
                    featured
                      ? "bg-gradient-to-br from-[#D71920] via-[#c4171e] to-[#9e1218] text-white shadow-[0_30px_80px_-24px_rgba(215,25,32,0.5)] ring-1 ring-white/15"
                      : "card-elevated border border-[var(--border)] bg-white"
                  }`}
                >
                  {/* Decorative wash on the featured row */}
                  {featured && (
                    <>
                      <div
                        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-40"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(255,255,255,0.45), transparent 70%)",
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_45%)]" />
                    </>
                  )}

                  {/* The enormous number */}
                  <div className="relative flex items-baseline">
                    <span
                      className={`font-display font-semibold leading-[0.85] tracking-tight ${
                        featured ? "text-white" : "text-[#111111]"
                      }`}
                      style={{ fontSize: "clamp(4.5rem, 13vw, 11rem)" }}
                    >
                      <Counter
                        value={stat.value}
                        suffix={stat.suffix}
                        tone={featured ? "dark" : "light"}
                        variant="inline"
                      />
                    </span>
                  </div>

                  {/* Label + context on the right */}
                  <div className="relative">
                    <div className="mb-5 flex items-center gap-3">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          featured
                            ? "bg-white/15 text-white ring-1 ring-white/20"
                            : "bg-[#111111] text-white transition-colors group-hover:bg-[#D71920]"
                        }`}
                      >
                        <Icon size={22} />
                      </span>
                      <span
                        className={`font-display text-2xl font-semibold tracking-tight sm:text-3xl ${
                          featured ? "text-white" : "text-[#111111]"
                        }`}
                      >
                        {stat.label}
                      </span>
                    </div>
                    <p
                      className={`max-w-md text-base leading-relaxed ${
                        featured ? "text-white/88" : "text-[#444444]"
                      }`}
                    >
                      {meta.context}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
