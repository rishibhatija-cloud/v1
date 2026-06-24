"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Compass, Cpu, Send, LineChart, type LucideIcon } from "lucide-react";
import { distributionStoryContent, distributionSteps } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { PremiumButton } from "@/components/motion/PremiumButton";
import { stepVisuals } from "@/components/visuals/ProcessVisual";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const stepIcons: LucideIcon[] = [Compass, Cpu, Send, LineChart];

type Step = (typeof distributionSteps)[number];

/** The content of one step card — shared by the sticky deck and the static fallback. */
function CardInner({
  step,
  index,
  total,
}: {
  step: Step;
  index: number;
  total: number;
}) {
  const Icon = stepIcons[index];
  const Visual = stepVisuals[index];
  const illustrationFirst = index % 2 === 0;

  return (
    <div className="grid flex-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Illustration — dark panel with a floating white mockup, like the reference */}
      <div className={illustrationFirst ? "lg:order-1" : "lg:order-2"}>
        <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#111111] p-5 sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.35), transparent 70%)",
            }}
          />
          <div className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <Visual />
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className={illustrationFirst ? "lg:order-2" : "lg:order-1"}>
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D71920]/10 text-[#D71920]">
            <Icon size={20} />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D71920]">
            Step {step.step}
          </span>
        </div>

        <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">
          {step.title}
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-[#444444]">
          {step.description}
        </p>

        <div className="mt-7 flex items-center gap-4">
          <span className="font-display text-3xl font-semibold text-[#111111]/12">
            {step.step}
          </span>
          <span className="h-px w-10 bg-[#111111]/15" />
          <span className="text-sm text-[#666666]">
            of {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-8">
          <PremiumButton href="#contact">Get Free Quote</PremiumButton>
        </div>
      </div>
    </div>
  );
}

const cardShell =
  "relative flex min-h-[78vh] flex-col justify-center overflow-hidden rounded-[28px] border border-[#111111]/8 bg-white p-6 shadow-[0_30px_90px_-24px_rgba(17,17,17,0.3)] sm:p-10 lg:p-14";

/** One sticky card in the deck: pins near the top while the next card scrolls up and stacks over it. */
function DeckCard({
  step,
  index,
  total,
  progress,
}: {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Cards behind the leading edge recede slightly for depth (reference does the same).
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.04]
  );

  return (
    // Outer wrapper stays transform-free so `position: sticky` is reliable.
    <div
      className={`sticky ${index > 0 ? "mt-10" : ""}`}
      style={{ top: `calc(6rem + ${index * 1.1}rem)`, zIndex: index + 1 }}
    >
      <motion.div style={{ scale }} className="origin-top">
        <article className={cardShell}>
          <CardInner step={step} index={index} total={total} />
        </article>
      </motion.div>
    </div>
  );
}

/** Sticky stacking deck (large screens, motion enabled). */
function Deck() {
  const containerRef = useRef<HTMLDivElement>(null);
  const total = distributionSteps.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-12 hidden max-w-5xl pb-[14vh] lg:block"
    >
      {distributionSteps.map((step, i) => (
        <DeckCard
          key={step.step}
          step={step}
          index={i}
          total={total}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

/** Static stacked list — used on mobile and when reduced motion is requested. */
function StaticList({ className = "" }: { className?: string }) {
  const total = distributionSteps.length;

  return (
    <div className={`mx-auto mt-10 max-w-3xl space-y-8 pb-12 ${className}`}>
      {distributionSteps.map((step, i) => (
        <ScrollReveal key={step.step}>
          <article className={cardShell}>
            <CardInner step={step} index={i} total={total} />
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}

export function DistributionStory() {
  const reduced = useReducedMotion();

  return (
    <section
      id="process"
      // NOTE: must be `overflow-clip`, not `overflow-hidden`. `overflow-hidden`
      // creates a scroll container that breaks the sticky stacking deck below.
      className="relative overflow-clip bg-[#F5F5F5] px-4 pt-20 sm:px-6 md:pt-28 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[600px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse, rgba(215,25,32,0.06), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
            How It Works
          </span>
        </ScrollReveal>
        <ScrollWordReveal
          text={distributionStoryContent.title}
          as="h2"
          className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        />
        <ScrollReveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-[#444444] sm:text-lg">
            {distributionStoryContent.subtitle}
          </p>
        </ScrollReveal>
      </div>

      {reduced ? (
        <StaticList />
      ) : (
        <>
          {/* Mobile / tablet: plain stacked cards */}
          <StaticList className="lg:hidden" />
          {/* Desktop: sticky stacking deck */}
          <Deck />
        </>
      )}

      <div className="pb-12" />
    </section>
  );
}
