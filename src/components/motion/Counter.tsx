"use client";

import { useCountUp } from "@/hooks/useCountUp";

export function Counter({
  value,
  suffix = "",
  label,
  tone = "light",
  variant = "stacked",
}: {
  value: number;
  suffix?: string;
  label?: string;
  tone?: "light" | "dark";
  variant?: "stacked" | "inline";
}) {
  const { value: count, ref } = useCountUp(value);
  const dark = tone === "dark";

  // Inline: render only the animated number, inheriting size/color from parent.
  // Used by large editorial stat rows that supply their own typography.
  if (variant === "inline") {
    return (
      <span ref={ref}>
        {count}
        {suffix}
      </span>
    );
  }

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
