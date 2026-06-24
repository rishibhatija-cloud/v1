"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * "Footer reveal" layout: the footer is pinned to the bottom of the viewport on a
 * lower z-index, while the page content sits above it with an opaque background.
 * Reserving space equal to the footer's height lets the content slide up at the
 * very end of the page, uncovering the footer from bottom to top.
 *
 * Falls back to a normal in-flow footer when the effect doesn't make sense
 * (small screens, or a footer taller than the viewport).
 */
export function RevealFooter({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  const footerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const update = () => {
      const fh = el.offsetHeight;
      setHeight(fh);
      // Only reveal when the footer fits comfortably within the viewport.
      setEnabled(window.innerWidth >= 768 && window.innerHeight > fh + 80);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div
        className="relative z-10 bg-[var(--surface)]"
        style={{ marginBottom: enabled ? height : 0 }}
      >
        {children}
      </div>
      <div
        ref={footerRef}
        className={enabled ? "fixed inset-x-0 bottom-0 z-0" : "relative z-0"}
        aria-hidden={false}
      >
        {footer}
      </div>
    </>
  );
}
