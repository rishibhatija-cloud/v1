"use client";

import { tickerPublications } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Pub = { name: string; logo?: string };

function Row({ items, reverse = false }: { items: Pub[]; reverse?: boolean }) {
  const reduced = useReducedMotion();
  const track = [...items, ...items];
  const anim = reduced ? "" : reverse ? "marquee-track-reverse" : "marquee-track";

  return (
    <div className="relative overflow-hidden marquee-fade-edges">
      <div className={`flex w-max items-center gap-4 py-2 ${anim}`} aria-hidden>
        {track.map((pub, i) => (
          <div
            key={`${pub.name}-${i}`}
            className="group flex h-14 shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-6 shadow-sm transition-colors hover:border-[#D71920]/40"
          >
            {pub.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={pub.logo}
                alt={pub.name}
                className="h-7 w-auto max-w-[150px] object-contain grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
              />
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-[#D71920]/60 transition-colors group-hover:bg-[#D71920]" />
                <span className="whitespace-nowrap font-display text-base font-medium text-[#111111]">
                  {pub.name}
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogoTicker() {
  const half = Math.ceil(tickerPublications.length / 2);
  const row1 = tickerPublications.slice(0, half);
  const row2 = tickerPublications.filter((pub) => pub.logo);

  return (
    <section className="relative border-y border-[var(--border)] bg-[var(--surface-muted)]/60 py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#666666]">
          As featured across India&apos;s most trusted publications
        </p>
        <div className="flex flex-col gap-3">
          <Row items={row1} />
          <Row items={row2.length > 0 ? row2 : tickerPublications.slice(half)} reverse />
        </div>
      </div>
    </section>
  );
}
