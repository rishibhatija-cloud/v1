"use client";

import { motion } from "framer-motion";
import { Package, Layers, Clock, Wallet, type LucideIcon } from "lucide-react";
import { offersContent, offers } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { EASE_PREMIUM } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  package: Package,
  layers: Layers,
  clock: Clock,
  wallet: Wallet,
};

export function Offers() {
  return (
    <section className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
            {offersContent.eyebrow}
          </span>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            {offersContent.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#444444] sm:text-lg">
            {offersContent.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((offer, i) => {
            const Icon = iconMap[offer.icon];
            return (
              <ScrollReveal key={offer.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-[#D71920]/30 bg-white p-6 shadow-sm transition-colors hover:border-solid hover:border-[#D71920]/50"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D71920]/10 text-[#D71920] transition-colors group-hover:bg-[#D71920] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#444444]">
                      {offer.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#111111]">
                    {offer.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#444444]">
                    {offer.description}
                  </p>
                  <p className="mt-5 font-display text-lg font-semibold text-[#D71920]">
                    {offer.highlight}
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
