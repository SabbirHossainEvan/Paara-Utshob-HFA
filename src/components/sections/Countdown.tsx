"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionHeading, BuntingBanner, StarBurst } from "@/components/decorations";

const TARGET = new Date("2026-12-04T11:00:00+06:00").getTime();

const ZERO = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function getRemaining() {
  const now = Date.now();
  const diff = Math.max(TARGET - now, 0);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const minutes = Math.floor((diff / 60_000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function CountdownSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  // Start with zeros to avoid SSR/CSR hydration mismatch; update on mount.
  const [t, setT] = useState(ZERO);
  const [prev, setPrev] = useState(ZERO);

  useEffect(() => {
    const update = () => {
      setPrev((p) => {
        const cur = getRemaining();
        // Only mark change if second changed
        return cur;
      });
      setT(getRemaining());
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  const units = [
    { label: "Days", value: t.days, prev: prev.days, color: "#d62828" },
    { label: "Hours", value: t.hours, prev: prev.hours, color: "#f4a93d" },
    { label: "Minutes", value: t.minutes, prev: prev.minutes, color: "#1b6b3a" },
    { label: "Seconds", value: t.seconds, prev: prev.seconds, color: "#8e44ad" },
  ];

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fdf8ee] via-[#fbe9c4]/40 to-[#fdf8ee] paper-grain overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 opacity-50">
        <BuntingBanner />
      </div>

      {/* Subtle star bursts only in the extreme top corners and far bottom — never near text */}
      <StarBurst className="absolute top-[3%] left-[2%] w-6 h-6 opacity-25" />
      <StarBurst className="absolute top-[4%] right-[3%] w-7 h-7 opacity-25" color="#d62828" />
      <StarBurst className="absolute bottom-[3%] left-[3%] w-6 h-6 opacity-25" color="#1b6b3a" />
      <StarBurst className="absolute bottom-[4%] right-[2%] w-7 h-7 opacity-25" color="#f4a93d" />

      <SectionHeading
        kicker="Save the date"
        title="Countdown to the festival"
        subtitle="Mark your calendar and join us under the Baridhara sky for a day of kindness, music, and community joy."
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        className="relative max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6"
      >
        {units.map((u, i) => (
          <CountdownCard
            key={u.label}
            label={u.label}
            value={u.value}
            color={u.color}
            delay={0.15 * i}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="relative mt-12 text-center"
      >
        <p className="font-[family-name:var(--font-caveat)] text-2xl md:text-3xl text-foreground/80">
          Inauguration at 11:00 AM
        </p>
        <p className="mt-2 text-muted-foreground text-sm md:text-base">
          4 December 2026 · Rd. 2 &amp; 3, Baridhara Diplomatic Zone
        </p>
      </motion.div>
    </section>
  );
}

function CountdownCard({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  const valueStr = String(value).padStart(2, "0");
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -8, scale: 1.04 }}
      className="relative bg-card rounded-2xl shadow-lg border-2 border-[#ead9b6] p-6 md:p-8 text-center overflow-hidden"
    >
      {/* Pulse ring around card */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ boxShadow: `0 0 0 0 ${color}66` }}
        animate={{ boxShadow: [`0 0 0 0 ${color}55`, `0 0 0 12px ${color}00`, `0 0 0 0 ${color}00`] }}
        transition={{ duration: 2.4, repeat: Infinity, delay }}
      />

      {/* Decorative corner */}
      <div className="absolute top-2 left-2 w-3 h-3 rounded-full" style={{ background: `${color}66` }} />
      <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full" style={{ background: `${color}66` }} />

      <div
        suppressHydrationWarning
        className="relative font-[family-name:var(--font-playfair)] font-extrabold text-4xl md:text-6xl tabular-nums"
        style={{ color }}
      >
        {/* Flip animation when value changes */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={valueStr}
            initial={{ rotateX: -90, opacity: 0, y: -10 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={{ rotateX: 90, opacity: 0, y: 10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ transformOrigin: "center", backfaceVisibility: "hidden" }}
          >
            {valueStr}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-2 text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground font-semibold">
        {label}
      </div>
    </motion.div>
  );
}
