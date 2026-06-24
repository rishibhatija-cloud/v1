"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/lib/motion";

const publications = [
  { name: "Business Standard", match: 94 },
  { name: "Mint", match: 89 },
  { name: "ANI", match: 87 },
  { name: "Outlook", match: 82 },
];

const chartBars = [40, 65, 55, 80, 72, 90, 85];

export function AIDashboard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#111111] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <div className="h-2 w-2 rounded-full bg-[#D71920]" />
        <div className="h-2 w-2 rounded-full bg-white/20" />
        <div className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-2 text-xs text-white/50">
          NewsReach AI · Targeting Dashboard
        </span>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
            Publication Mapping
          </p>
          <div className="mt-3 space-y-2">
            {publications.map((pub, i) => (
              <motion.div
                key={pub.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: EASE_PREMIUM }}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-xs text-white/80">{pub.name}</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pub.match}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: EASE_PREMIUM }}
                      className="h-full rounded-full bg-[#D71920]"
                    />
                  </div>
                  <span className="text-xs font-medium text-[#D71920]">
                    {pub.match}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
            AI Recommendations
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["FinTech angle", "CXO quote", "Data hook", "Regional pitch"].map(
              (chip, i) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08, ease: EASE_PREMIUM }}
                  className="rounded-full border border-[#D71920]/30 bg-[#D71920]/10 px-3 py-1 text-[11px] text-white/90"
                >
                  {chip}
                </motion.span>
              )
            )}
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-widest text-white/50">
            Placement Analytics
          </p>
          <div className="mt-2 flex items-end gap-1.5 h-16">
            {chartBars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.06, duration: 0.6, ease: EASE_PREMIUM }}
                className="flex-1 rounded-sm bg-[#D71920]/80"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/50">Audience match score</span>
          <span className="font-semibold text-white">91.4%</span>
        </div>
      </div>
    </div>
  );
}
