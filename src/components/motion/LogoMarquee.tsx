"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export function LogoMarquee({ logos }: { logos: string[] }) {
  const reduced = useReducedMotion();
  const track = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden marquee-fade-edges py-4">
      <div
        className={`flex w-max gap-12 ${reduced ? "" : "marquee-track"}`}
        aria-hidden={!reduced}
      >
        {track.map((logo, i) => (
          <div
            key={`${logo}-${i}`}
            className="flex shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-white px-8 py-4 shadow-sm"
          >
            <span className="whitespace-nowrap font-display text-lg font-medium text-[#111111]">
              {logo}
            </span>
          </div>
        ))}
      </div>
      {reduced && (
        <div className="mt-4 flex flex-wrap justify-center gap-3" aria-label="Publication partners">
          {logos.map((logo) => (
            <span
              key={logo}
              className="rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[#444444]"
            >
              {logo}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
