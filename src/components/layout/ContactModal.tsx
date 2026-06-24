"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { siteConfig } from "@/lib/content";
import { EASE_PREMIUM } from "@/lib/motion";

export function ContactModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/50"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
            className="fixed left-1/2 top-1/2 z-[80] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border)] bg-white p-8 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2
                  id="contact-title"
                  className="font-display text-2xl font-semibold text-[#111111]"
                >
                  Get Free Quote
                </h2>
                <p className="mt-1 text-sm text-[#444444]">
                  Tell us about your PR goals. We&apos;ll respond within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-[#444444] hover:text-[#111111]"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              {["Name", "Email", "Company"].map((label) => (
                <div key={label}>
                  <label className="mb-1.5 block text-sm font-medium text-[#111111]">
                    {label}
                  </label>
                  <input
                    type={label === "Email" ? "email" : "text"}
                    required
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm text-[#111111] outline-none focus:border-[#D71920] focus:ring-1 focus:ring-[#D71920]"
                  />
                </div>
              ))}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#111111]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm text-[#111111] outline-none focus:border-[#D71920] focus:ring-1 focus:ring-[#D71920]"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#D71920] py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#b9151b]"
              >
                Submit Request
              </button>
            </form>
            <p className="mt-4 text-center text-xs text-[#666666]">
              {siteConfig.url}
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
