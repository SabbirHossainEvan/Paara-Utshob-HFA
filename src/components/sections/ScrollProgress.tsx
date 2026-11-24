"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/* Top-of-page scroll progress bar in festival colours */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 origin-left z-50 bg-gradient-to-r from-primary via-chart-3 to-accent"
    />
  );
}
