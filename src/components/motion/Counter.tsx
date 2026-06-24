"use client";

import { useCountUp } from "@/hooks/useCountUp";

export function Counter({
  value,
  suffix = "",
  label,
  tone = "light",
}: {
  value: number;
  suffix?: string;
  label: string;
  tone?: "light" | "dark";
}) {
  const { value: count, ref } = useCountUp(value);
  const dark = tone === "dark";

  return (
    <div className="text-center">
      <span
        ref={ref}
        className={`font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl ${
          dark ? "text-white" : "text-[#111111]"
        }`}
      >
        {count}
        {suffix}
      </span>
      <p
        className={`mt-3 text-sm font-medium uppercase tracking-widest ${
          dark ? "text-white/55" : "text-[#444444]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}
