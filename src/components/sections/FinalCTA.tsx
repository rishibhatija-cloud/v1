"use client";

import { finalCtaContent } from "@/lib/content";
import { WordReveal } from "@/components/motion/WordReveal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PremiumButton } from "@/components/motion/PremiumButton";

export function FinalCTA({ onContactClick }: { onContactClick: () => void }) {
  return (
    <section className="relative overflow-hidden bg-[#111111] py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[860px] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse, rgba(215,25,32,0.25), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <ScrollReveal>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            <span className="h-2 w-2 rounded-full bg-[#D71920] animate-pulse-ring" />
            Ready when you are
          </span>
        </ScrollReveal>

        <WordReveal
          text={finalCtaContent.headline}
          as="h2"
          className="font-display text-4xl font-semibold text-white sm:text-5xl lg:text-6xl"
        />

        <ScrollReveal delay={0.2} className="mt-6">
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/70">
            {finalCtaContent.subheadline}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.35} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <PremiumButton onClick={onContactClick}>{finalCtaContent.cta}</PremiumButton>
          <PremiumButton href="#network" variant="outline" className="border-white/25 text-white hover:border-white hover:text-white">
            View Media Network
          </PremiumButton>
        </ScrollReveal>

        <ScrollReveal delay={0.5} className="mt-8">
          <p className="text-sm text-white/45">
            No retainer to start · Transparent reporting · Premier Google &amp; media partnerships
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
