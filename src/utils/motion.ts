import type { Variants } from "framer-motion";

// The only entrance animation on the site: a quick fade up.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export const staggerContainer = (staggerDelay = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: staggerDelay } },
});

// Shared props for sections that reveal when scrolled into view
export const inViewProps = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-60px" },
} as const;
