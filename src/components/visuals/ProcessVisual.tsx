"use client";

import { type ReactNode } from "react";
import { type MotionValue, motion, useTransform } from "framer-motion";
import { ArrowRight, BarChart3, FileText, Network, Sparkles } from "lucide-react";

function useStepOpacity(
  progress: MotionValue<number>,
  index: number,
  total: number
) {
  const start = index / total;
  const end = (index + 1) / total;
  const enter = start + 0.04;
  const exit = end - 0.04;

  if (index === 0) {
    return useTransform(progress, [0, exit, end], [1, 1, total === 1 ? 1 : 0]);
  }
  if (index === total - 1) {
    return useTransform(progress, [start, enter], [0, 1]);
  }
  return useTransform(progress, [start, enter, exit, end], [0, 1, 1, 0]);
}

function StrategyMockup() {
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-4 flex items-center gap-2">
        <FileText size={16} className="text-[#D71920]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-[#666666]">
          Story Brief
        </span>
      </div>
      <div className="rounded-xl border border-[#111111]/10 bg-[#F5F5F5] p-5">
        <p className="font-display text-lg font-semibold leading-snug text-[#111111]">
          FinTech startup secures Series B, expands to tier-2 cities
        </p>
        <div className="mt-4 space-y-2">
          {["Audience: Business & startup press", "Angle: Market expansion", "Tone: Authoritative"].map(
            (line) => (
              <div key={line} className="flex items-center gap-2 text-sm text-[#444444]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D71920]" />
                {line}
              </div>
            )
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Headline", "Quote", "Data point"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#D71920]/25 bg-[#D71920]/8 px-3 py-1 text-[11px] font-medium text-[#D71920]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function MatchingMockup() {
  const pubs = [
    { name: "Business Standard", match: 94 },
    { name: "Mint", match: 89 },
    { name: "ANI", match: 87 },
    { name: "Economic Times", match: 82 },
  ];

  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles size={16} className="text-[#D71920]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-[#666666]">
          AI Publication Match
        </span>
      </div>
      <div className="space-y-3">
        {pubs.map((pub) => (
          <div
            key={pub.name}
            className="rounded-xl border border-[#111111]/10 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-[#111111]">{pub.name}</span>
              <span className="text-sm font-semibold text-[#D71920]">{pub.match}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#F5F5F5]">
              <div
                className="h-full rounded-full bg-[#D71920]"
                style={{ width: `${pub.match}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DistributionMockup() {
  const nodes = ["Your Story", "NewsReach", "ANI", "Mint", "TOI"];

  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-4 flex items-center gap-2">
        <Network size={16} className="text-[#D71920]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-[#666666]">
          Editorial Distribution
        </span>
      </div>
      <div className="flex flex-col items-center gap-2 py-4">
        {nodes.map((node, i) => (
          <div key={node} className="flex w-full flex-col items-center">
            <div
              className={`w-full rounded-xl border px-4 py-3 text-center text-sm font-medium ${
                i === 1
                  ? "border-[#D71920]/30 bg-[#D71920]/10 text-[#D71920]"
                  : "border-[#111111]/10 bg-white text-[#111111] shadow-sm"
              }`}
            >
              {node}
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight size={14} className="my-1 rotate-90 text-[#D71920]/60" />
            )}
          </div>
        ))}
      </div>
      <p className="mt-auto text-center text-xs text-[#666666]">
        12 publications matched · Editorial review in progress
      </p>
    </div>
  );
}

function ReportMockup() {
  const bars = [45, 62, 78, 88, 95, 72, 84];
  const metrics = [
    { label: "Placements", value: "14" },
    { label: "Backlinks", value: "28" },
    { label: "Authority", value: "+847%" },
  ];

  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-4 flex items-center gap-2">
        <BarChart3 size={16} className="text-[#D71920]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-[#666666]">
          Coverage Report
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-[#111111]/10 bg-white p-3 text-center shadow-sm"
          >
            <p className="text-[10px] uppercase tracking-wider text-[#666666]">{m.label}</p>
            <p className="font-display text-xl font-semibold text-[#111111]">{m.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex h-28 items-end gap-1.5 rounded-xl border border-[#111111]/10 bg-[#F5F5F5] p-4">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-[#D71920]"
            style={{ height: `${h}%`, opacity: 0.4 + (i / bars.length) * 0.6 }}
          />
        ))}
      </div>
    </div>
  );
}

export const stepVisuals = [
  StrategyMockup,
  MatchingMockup,
  DistributionMockup,
  ReportMockup,
];

export function ProcessVisual({
  progress,
  total,
  activeStep,
}: {
  progress?: MotionValue<number>;
  total: number;
  /** Used for reduced-motion static fallback. */
  activeStep?: number;
}) {
  const staticActive = activeStep ?? 0;

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="relative overflow-hidden rounded-3xl border border-[#111111]/10 bg-white shadow-[0_12px_48px_rgba(17,17,17,0.1)]">
        <div className="flex items-center gap-2 border-b border-[#111111]/8 px-5 py-3">
          <div className="h-2 w-2 rounded-full bg-[#D71920]" />
          <div className="h-2 w-2 rounded-full bg-[#111111]/15" />
          <div className="h-2 w-2 rounded-full bg-[#111111]/15" />
          <span className="ml-1 text-xs text-[#666666]">newsreach.in/process</span>
        </div>

        <div className="relative min-h-[340px] sm:min-h-[380px]">
          {stepVisuals.slice(0, total).map((Visual, i) =>
            progress ? (
              <StepVisualOverlay key={i} progress={progress} index={i} total={total}>
                <Visual />
              </StepVisualOverlay>
            ) : (
              <div
                key={i}
                className={`absolute inset-0 ${i === staticActive ? "opacity-100" : "opacity-0"}`}
              >
                <Visual />
              </div>
            )
          )}
        </div>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {Array.from({ length: total }).map((_, i) =>
          progress ? (
            <StepDot key={i} progress={progress} index={i} total={total} />
          ) : (
            <div
              key={i}
              className={`h-1.5 rounded-full ${
                i === staticActive ? "w-6 bg-[#D71920]" : "w-1.5 bg-[#111111]/15"
              }`}
            />
          )
        )}
      </div>
    </div>
  );
}

function StepVisualOverlay({
  progress,
  index,
  total,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  children: ReactNode;
}) {
  const opacity = useStepOpacity(progress, index, total);

  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      {children}
    </motion.div>
  );
}

function StepDot({
  progress,
  index,
  total,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const mid = (start + end) / 2;
  const width = useTransform(progress, [start, mid, end], [6, 24, 6]);
  const bg = useTransform(
    progress,
    [start, mid, end],
    ["rgba(17,17,17,0.15)", "rgba(215,25,32,1)", "rgba(17,17,17,0.15)"]
  );

  return (
    <motion.div className="h-1.5 rounded-full" style={{ width, backgroundColor: bg }} />
  );
}
