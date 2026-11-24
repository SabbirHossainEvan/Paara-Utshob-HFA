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
    desc: "Ring toss, balloon darts, fishing games, and classic fairground favourites for all ages.",
    color: "#d62828",
  },
  {
    icon: Dog,
    title: "Pet Parade Show",
    desc: "Dress up your furry friends and parade them down the Baridhara promenade with prizes to win.",
    color: "#f4a93d",
  },
  {
    icon: HeartHandshake,
    title: "Kindness Corner",
    desc: "A quiet corner dedicated to community kindness — write a thank-you note, give a gift, share a story.",
    color: "#1b6b3a",
  },
  {
    icon: User,
    title: "Ventriloquist",
    desc: "Watch a master ventriloquist breathe life into puppets that talk, sing, and banter with the crowd.",
    color: "#8e44ad",
  },
  {
    icon: Theater,
    title: "Puppet Show",
    desc: "Traditional Bengali puppet theatre brings folk tales to life with music, colour, and laughter.",
    color: "#2a7de1",
  },
  {
    icon: Bird,
    title: "Parrot Fortune Telling",
    desc: "A parrot picks your fortune card — a beloved street tradition that has charmed generations.",
    color: "#e67e22",
  },
  {
    icon: BookOpen,
    title: "Storytelling",
    desc: "Gather round as storytellers spin tales of old Dhaka, kind kings, and curious adventures.",
    color: "#16a085",
  },
  {
    icon: Palette,
    title: "Crafting & Art",
    desc: "Hands-on workshops in painting, pottery, and traditional Bengali craft techniques.",
    color: "#c0392b",
  },
  {
    icon: Sparkles,
    title: "Well-Being Sessions",
    desc: "Short guided sessions on mindfulness, gentle yoga, and community wellness — open to all.",
    color: "#27ae60",
  },
  {
    icon: Dice5,
    title: "Street Games",
    desc: "Kanamachi, gollachut, ludu, and other street games that bring back childhood memories.",
    color: "#2980b9",
  },
  {
    icon: UtensilsCrossed,
    title: "Unique Food",
    desc: "From pitha to fuchka, biryani to bhapa — sample unique flavours from across Bangladesh.",
    color: "#e74c3c",
  },
  {
    icon: Hammer,
    title: "Local Handicrafts",
    desc: "Browse stalls of jute, clay, nakshi kantha, and contemporary crafts by local artisans.",
    color: "#d35400",
  },
  {
    icon: Music,
    title: "Stage Shows",
    desc: "Live music, dance, and cultural performances on the main stage through the entire day.",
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

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {HIGHLIGHTS.map((h, i) => {
          const Icon = h.icon;
          return (
            <HighlightCard
              key={h.title}
              icon={<Icon className="w-7 h-7" />}
              title={h.title}
              desc={h.desc}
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
  desc,
  color,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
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
      className="group relative bg-card rounded-2xl border-2 border-[#ead9b6] shadow-md hover:shadow-2xl transition-shadow p-6 overflow-hidden"
    >
      {/* Color splash on hover */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 group-hover:opacity-40 transition-opacity duration-300"
        style={{ background: color }}
      />
      {/* Animated icon bounces on hover */}
      <motion.div
        className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-sm"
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
      <h3 className="font-[family-name:var(--font-playfair)] font-bold text-xl text-foreground mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {desc}
      </p>
      {/* Bottom accent line draws in */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 + index * 0.05, duration: 0.8 }}
        className="mt-4 h-1 rounded-full"
        style={{ background: color }}
      />
    </motion.article>
  );
}
