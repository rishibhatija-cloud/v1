"use client";

import { useState } from "react";
import { Newspaper, Clapperboard, TrendingUp, Play, type LucideIcon } from "lucide-react";
import { videoContent, videoHighlights } from "@/lib/content";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PremiumButton } from "@/components/motion/PremiumButton";

const iconMap: Record<string, LucideIcon> = {
  newspaper: Newspaper,
  clapperboard: Clapperboard,
  trending: TrendingUp,
};

export function VideoSection({ onQuoteClick }: { onQuoteClick: () => void }) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${videoContent.youtubeId}/maxresdefault.jpg`;

  return (
    <section
      id="video"
      className="relative overflow-hidden bg-[#111111] px-4 py-20 sm:px-6 md:py-28 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-30" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[700px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse, rgba(215,25,32,0.18), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ScrollReveal>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D71920]">
              {videoContent.eyebrow}
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {videoContent.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
              {videoContent.subtitle}
            </p>
          </ScrollReveal>

          <div className="mt-10 space-y-4">
            {videoHighlights.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <ScrollReveal key={item.title} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D71920]/15 text-[#D71920]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/60">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={0.25} className="mt-10">
            <PremiumButton onClick={onQuoteClick}>{videoContent.cta}</PremiumButton>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[20px] bg-gradient-to-br from-[#D71920]/30 to-transparent opacity-60 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-video w-full">
                {playing ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${videoContent.youtubeId}?autoplay=1&rel=0`}
                    title={videoContent.videoTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="group absolute inset-0 flex w-full items-center justify-center"
                    aria-label={`Play video: ${videoContent.videoTitle}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumb}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/25" />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#D71920] text-white shadow-lg transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play size={28} className="ml-1 fill-white" />
                    </span>
                  </button>
                )}
              </div>
              <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-white/60">
                {videoContent.videoTitle}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
