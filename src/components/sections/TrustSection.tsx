"use client";

import { proofContent, proofStats } from "@/lib/content";
import { Counter } from "@/components/motion/Counter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function TrustSection() {
  return (
    <section id="network" className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
            Proof &amp; Reach
          </span>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            {proofContent.title}
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[#111111] px-6 py-12 shadow-2xl sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(215,25,32,0.35), transparent 70%)",
              }}
            />
            <div className="relative grid gap-10 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
              {proofStats.map((stat) => (
                <Counter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  tone="dark"
                />
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mx-auto mt-10 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-[#444444] sm:text-lg">
            {proofContent.description}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
