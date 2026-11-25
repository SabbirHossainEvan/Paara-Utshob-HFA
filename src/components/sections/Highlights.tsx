"use client";

import { motion } from "framer-motion";
import {
  Gamepad2, Dog, HeartHandshake, User, Theater, Bird,
  BookOpen, Palette, Sparkles, Dice5, UtensilsCrossed, Hammer, Music,
} from "lucide-react";
import { SectionHeading } from "@/components/decorations";
import { useRef, useState } from "react";

const HIGHLIGHTS = [
  {
    icon: Gamepad2,
    title: "Fun Carnival Games",
    color: "#d62828",
  },
  {
    icon: Dog,
    title: "Pet Parade Show",
    color: "#f4a93d",
  },
  {
    icon: HeartHandshake,
    title: "Kindness Corner",
    color: "#1b6b3a",
  },
  {
    icon: User,
    title: "Ventriloquist",
    color: "#8e44ad",
  },
  {
    icon: Theater,
    title: "Puppet Show",
    color: "#2a7de1",
  },
  {
    icon: Bird,
    title: "Parrot Fortune Telling",
    color: "#e67e22",
  },
  {
    icon: BookOpen,
    title: "Storytelling",
    color: "#16a085",
  },
  {
    icon: Palette,
    title: "Crafting & Art",
    color: "#c0392b",
  },
  {
    icon: Sparkles,
    title: "Well-Being Sessions",
    color: "#27ae60",
  },
  {
    icon: Dice5,
    title: "Street Games",
    color: "#2980b9",
  },
  {
    icon: UtensilsCrossed,
    title: "Unique Food",
    color: "#e74c3c",
  },
  {
    icon: Hammer,
    title: "Local Handicrafts",
    color: "#d35400",
  },
  {
    icon: Music,
    title: "Stage Shows",
    color: "#9b59b6",
  },
];

export default function HighlightsSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fbe9c4]/30 via-[#fdf8ee] to-[#fbe9c4]/40 paper-grain overflow-hidden">
      <SectionHeading
        kicker="The only street fest in Dhaka that includes"
        title="A day full of wonder"
        subtitle="Thirteen curated experiences that turn one Baridhara afternoon into a memory your family will talk about for years."
      />

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
        {HIGHLIGHTS.map((h, i) => {
          const Icon = h.icon;
          return (
            <HighlightCard
              key={h.title}
              icon={<Icon className="w-5 h-5 sm:w-7 sm:h-7" />}
              title={h.title}
              color={h.color}
              index={i}
            />
          );
        })}
      </div>

      {/* …and more tag */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10 text-center"
      >
        <motion.p
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="font-[family-name:var(--font-caveat)] text-2xl text-foreground/70 inline-block"
        >
          …and many more surprises on the day.
        </motion.p>
      </motion.div>
    </section>
  );
}

/* Card with magnetic hover tilt + animated icon + accent underline */
function HighlightCard({
  icon,
  title,
  color,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  color: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 50, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, type: "spring", stiffness: 80 }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="group relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 rounded-2xl border-2 border-[#ead9b6] bg-card p-4 shadow-md transition-shadow hover:shadow-2xl overflow-hidden sm:block sm:p-6"
    >
      {/* Color splash on hover */}
      <div
        className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-10 transition-opacity duration-300 group-hover:opacity-40 sm:-top-10 sm:-right-10 sm:h-32 sm:w-32"
        style={{ background: color }}
      />
      {/* Animated icon bounces on hover */}
      <motion.div
        className="relative mb-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm sm:mb-4 sm:h-14 sm:w-14"
        style={{ background: `${color}22`, color }}
        whileHover={{ scale: 1.15, rotate: [0, -8, 8, 0] }}
        transition={{ duration: 0.5 }}
      >
        {icon}
        {/* Pulse on first reveal */}
        <motion.div
          className="absolute inset-0 rounded-xl"
          style={{ boxShadow: `0 0 0 0 ${color}55` }}
          animate={{ boxShadow: [`0 0 0 0 ${color}55`, `0 0 0 12px ${color}00`] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.1 }}
        />
      </motion.div>
      <h3 className="mb-0 font-[family-name:var(--font-playfair)] text-lg font-bold text-foreground sm:mb-2 sm:text-xl">
        {title}
      </h3>
      {/* Bottom accent line draws in */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 + index * 0.05, duration: 0.8 }}
        className="col-span-2 mt-0 h-[3px] rounded-full sm:mt-4 sm:h-1"
        style={{ background: color }}
      />
    </motion.article>
  );
}
