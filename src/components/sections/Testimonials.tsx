"use client";

import { Star, Quote } from "lucide-react";
import { testimonials, testimonialsContent } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[var(--surface-muted)]/60 px-4 py-20 sm:px-6 md:py-28 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-14 max-w-2xl">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
            Testimonials
          </span>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            {testimonialsContent.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#444444] sm:text-lg">
            {testimonialsContent.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* summary card */}
          <ScrollReveal>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#111111] p-8 text-white">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-50"
                style={{ background: "radial-gradient(circle, rgba(215,25,32,0.5), transparent 70%)" }}
              />
              <div className="relative">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#D71920] text-[#D71920]" />
                  ))}
                </div>
                <p className="mt-6 font-display text-2xl font-semibold leading-snug">
                  Coverage clients trust, again and again.
                </p>
              </div>
              <div className="relative mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-display text-3xl font-semibold">500+</p>
                  <p className="text-xs uppercase tracking-widest text-white/50">Brands served</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold">1–3d</p>
                  <p className="text-xs uppercase tracking-widest text-white/50">Avg turnaround</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {testimonials.map((t, i) => (
            <ScrollReveal key={t.author} delay={(i + 1) * 0.1}>
              <div className="relative flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-8 shadow-sm">
                <Quote size={36} className="text-[#D71920]/20" aria-hidden />
                <blockquote className="mt-4 flex-1 font-display text-lg font-normal leading-relaxed text-[#111111] sm:text-xl">
                  {t.quote}
                </blockquote>
                <footer className="mt-8 flex items-center gap-3 border-t border-[var(--border)] pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D71920]/10 font-display text-lg font-semibold text-[#D71920]">
                    {t.author.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-[#111111]">{t.author}</p>
                    <p className="text-sm text-[#666666]">{t.role}</p>
                  </div>
                </footer>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
