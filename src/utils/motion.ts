import type { Transition, Variants } from 'motion/react';

export const FLUID_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 32,
  mass: 0.85,
};

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 32,
  mass: 0.72,
};

export const PAGE_TRANSITION: Transition = {
  duration: 0.36,
  ease: FLUID_EASE,
};

export const TAB_TRANSITION: Transition = {
  duration: 0.28,
  ease: FLUID_EASE,
};

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 14, scale: 0.992 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: PAGE_TRANSITION,
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.996,
    transition: { duration: 0.22, ease: FLUID_EASE },
  },
};

export const subViewVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: TAB_TRANSITION,
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: FLUID_EASE },
  },
};

export const backdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.26, ease: FLUID_EASE } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: FLUID_EASE } },
};

export const sheetVariants: Variants = {
  initial: { opacity: 0, y: 44, scale: 0.985 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SPRING_SMOOTH,
  },
  exit: {
    opacity: 0,
    y: 36,
    scale: 0.985,
    transition: { duration: 0.22, ease: FLUID_EASE },
  },
};

export const drawerVariants: Variants = {
  initial: { x: '100%' },
  animate: {
    x: 0,
    transition: SPRING_SMOOTH,
  },
  exit: {
    x: '100%',
    transition: { duration: 0.26, ease: FLUID_EASE },
  },
};
