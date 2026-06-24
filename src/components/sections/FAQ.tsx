"use client";

import { faqs } from "@/lib/content";
import { Accordion } from "@/components/ui/Accordion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PremiumButton } from "@/components/motion/PremiumButton";

export function FAQ() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <ScrollReveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
            FAQ
          </span>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-[#444444]">
            Everything you need to know about publishing with NewsReach. Still have questions? Our team is one message away.
          </p>
          <div className="mt-8">
            <PremiumButton href="#contact" variant="outline">
              Talk to our team
            </PremiumButton>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Accordion items={faqs} />
        </ScrollReveal>
      </div>
    </section>
  );
}
