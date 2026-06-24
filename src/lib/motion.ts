import type { Variants, Transition } from "framer-motion";

export const EASE_PREMIUM = [0.44, 0, 0.56, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.4,
  medium: 0.6,
  slow: 0.9,
  word: 1,
} as const;

export const VIEWPORT = {
  once: true,
  margin: "-10%" as const,
};

export const wordRevealTransition = (index: number): Transition => ({
  duration: DURATION.word,
  delay: index * 0.06,
  ease: EASE_PREMIUM,
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.medium, ease: EASE_PREMIUM },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.fast, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

export const wordInitial = {
  opacity: 0,
  filter: "blur(8px)",
  y: 20,
};

export const wordAnimate = {
  opacity: 1,
  filter: "blur(0px)",
  y: 0,
};
