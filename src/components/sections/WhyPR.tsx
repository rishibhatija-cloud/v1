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

function cardPlacement(index: number, featured: boolean) {
  if (!featured) return "";
  if (index === 1) return "lg:col-start-2 lg:row-start-1";
  if (index === 2) return "lg:col-start-3 lg:row-start-1";
  if (index === 3) return "lg:col-start-2 lg:col-span-2 lg:row-start-2";
  return "lg:row-span-2";
}

export function WhyPR() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#f5f5f5] px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-14 grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <ScrollReveal>
              <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
                Why It Matters
              </span>
            </ScrollReveal>
            <ScrollWordReveal
              text={whyPRContent.title}
              as="h2"
              className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            />
          </div>
          <ScrollReveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-[#444444]">
              Earned media compounds — every credible placement builds authority, links, and trust that paid ads simply can&apos;t buy.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:items-stretch">
          {whyPRCards.map((card, i) => {
            const Icon = iconMap[card.icon];
            const featured = i === 0;

            return (
              <ScrollReveal
                key={card.title}
                delay={i * 0.08}
                className={`h-full ${cardPlacement(i, featured)}`}
              >
                <motion.div
                  whileHover={{ y: featured ? -4 : -6 }}
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 ${
                    featured
                      ? "bg-gradient-to-br from-[#D71920] via-[#c4171e] to-[#9e1218] text-white shadow-[0_24px_60px_rgba(215,25,32,0.28)] ring-1 ring-white/15"
                      : "card-elevated border border-[var(--border)] bg-white transition-colors hover:border-[#D71920]/35"
                  }`}
                >
                  {featured && (
                    <>
                      <div
                        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(255,255,255,0.45), transparent 70%)",
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_45%)]" />
                    </>
                  )}

                  <div className="relative flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        featured
                          ? "bg-white/15 text-white ring-1 ring-white/20"
                          : "bg-[#111111] text-white transition-colors group-hover:bg-[#D71920]"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    {featured ? (
                      <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 ring-1 ring-white/20">
                        Primary benefit
                      </span>
                    ) : (
                      <span className="font-display text-sm font-semibold text-[#111111]/15">
                        0{i + 1}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`relative mt-6 font-display text-xl font-semibold sm:text-2xl ${
                      featured ? "text-white" : "text-[#111111]"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`relative mt-3 flex-1 text-sm leading-relaxed ${
                      featured ? "text-white/88" : "text-[#444444]"
                    }`}
                  >
                    {card.description}
                  </p>

                  <div className="relative mt-6 flex items-center justify-between">
                    {featured ? (
                      <span className="font-display text-sm font-semibold text-white/45">
                        01
                      </span>
                    ) : (
                      <span className="sr-only">Step 0{i + 1}</span>
                    )}
                    <ArrowUpRight
                      size={18}
                      className={`transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                        featured ? "text-white/75" : "text-[#D71920]"
                      }`}
                    />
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
