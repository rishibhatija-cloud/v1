"use client";

import { motion } from "framer-motion";
import { Star, TrendingUp } from "lucide-react";
import { heroContent, heroTrust } from "@/lib/content";
import { WordReveal } from "@/components/motion/WordReveal";
import { PremiumButton } from "@/components/motion/PremiumButton";
import { TiltCard } from "@/components/motion/TiltCard";
import { DistributionFlow } from "@/components/visuals/DistributionFlow";
import { EASE_PREMIUM } from "@/lib/motion";

const fadeRise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE_PREMIUM, delay },
});

export function Hero({ onQuoteClick }: { onQuoteClick: () => void }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-36 lg:pb-28">
      {/* layered background */}
      <div className="pointer-events-none absolute inset-0 spotlight-red" />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-70" />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full opacity-70"
        style={{ background: "radial-gradient(circle, rgba(215,25,32,0.12), transparent 70%)" }}
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10">
        <div>
          <motion.div {...fadeRise(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D71920]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#D71920] animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D71920]" />
              </span>
              {heroContent.badge}
            </span>
          </motion.div>

          <WordReveal
            text={heroContent.headline}
            as="h1"
            className="mt-6 font-display display-mega font-semibold text-[#111111]"
          />

          <motion.p
            {...fadeRise(0.5)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#444444] sm:text-xl"
          >
            {heroContent.subheadline}
          </motion.p>

          <motion.p
            {...fadeRise(0.62)}
            className="mt-4 max-w-lg text-sm leading-relaxed text-[#666666] sm:text-base"
          >
            {heroContent.valueProposition}
          </motion.p>

          <motion.div
            {...fadeRise(0.74)}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <PremiumButton onClick={onQuoteClick}>{heroContent.primaryCta}</PremiumButton>
            <PremiumButton href="#network" variant="outline">
              {heroContent.secondaryCta}
            </PremiumButton>
          </motion.div>

          {/* trust row */}
          <motion.div
            {...fadeRise(0.9)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#444444]"
          >
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-[#D71920] text-[#D71920]" />
              ))}
              <span className="ml-1 font-medium text-[#111111]">{heroTrust.rating}</span>
            </div>
            <span className="hidden h-4 w-px bg-[var(--border-strong)] sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp size={16} className="text-[#D71920]" />
              {heroTrust.note}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_PREMIUM, delay: 0.3 }}
          className="relative"
        >
          {/* floating tags */}
          <motion.div
            className="absolute -left-4 top-10 z-10 hidden rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-xs font-medium text-[#111111] shadow-lg sm:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500" />
            ANI · Published
          </motion.div>
          <motion.div
            className="absolute -right-3 bottom-24 z-10 hidden rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-xs font-medium text-[#111111] shadow-lg sm:block"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#D71920]" />
            Times of India · Live
          </motion.div>

          <TiltCard className="[transform-style:preserve-3d]">
            <DistributionFlow />
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
