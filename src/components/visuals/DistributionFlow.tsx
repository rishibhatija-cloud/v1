"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { distributionFlowSteps } from "@/lib/content";
import { EASE_PREMIUM } from "@/lib/motion";

export function DistributionFlow() {
  return (
    <div className="relative rounded-2xl border border-[var(--border)] bg-white p-6 shadow-lg sm:p-8">
      <div className="mb-6 flex items-center gap-2 border-b border-[var(--border)] pb-4">
        <div className="h-2.5 w-2.5 rounded-full bg-[#D71920]" />
        <div className="h-2.5 w-2.5 rounded-full bg-[#111111]/20" />
        <div className="h-2.5 w-2.5 rounded-full bg-[#111111]/20" />
        <span className="ml-2 text-xs text-[#666666]">newsreach.in/distribution</span>
      </div>

      <div className="flex flex-col gap-0">
        {distributionFlowSteps.map((step, i) => (
          <div key={step.label}>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.4 + i * 0.15,
                duration: 0.6,
                ease: EASE_PREMIUM,
              }}
              className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                  i === 1
                    ? "bg-[#D71920] text-white"
                    : "bg-[#111111] text-white"
                }`}
              >
                {i + 1}
              </div>
              <div>
                <p className="font-display text-base font-semibold text-[#111111]">
                  {step.label}
                </p>
                <p className="text-xs text-[#666666]">{step.description}</p>
              </div>
              {i === 1 && (
                <span className="ml-auto rounded-full bg-[#D71920]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D71920]">
                  AI
                </span>
              )}
            </motion.div>
            {i < distributionFlowSteps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{
                  delay: 0.55 + i * 0.15,
                  duration: 0.4,
                  ease: EASE_PREMIUM,
                }}
                className="flex justify-center py-1"
                style={{ originY: 0 }}
              >
                <ArrowDown size={16} className="text-[#D71920]" />
              </motion.div>
            )}
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6, ease: EASE_PREMIUM }}
        className="mt-6 rounded-xl bg-[#111111] p-4 text-center"
      >
        <p className="text-xs uppercase tracking-widest text-white/60">
          Authority Score
        </p>
        <p className="font-display text-3xl font-semibold text-white">+847%</p>
      </motion.div>
    </div>
  );
}
