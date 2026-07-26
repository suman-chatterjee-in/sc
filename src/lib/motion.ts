import type { Variants } from "framer-motion";

export const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const DURATION_BASE = 0.28;

export const revealViewport = { once: true, margin: "-80px 0px -80px 0px" };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_EDITORIAL },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: EASE_EDITORIAL },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_EDITORIAL },
  },
};

export function staggerContainer(stagger = 0.1, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };
}

export const hoverLift = {
  scale: 1.03,
  transition: { duration: DURATION_BASE, ease: EASE_EDITORIAL },
};

export const tapPress = {
  scale: 0.97,
  transition: { duration: 0.15, ease: EASE_EDITORIAL },
};
