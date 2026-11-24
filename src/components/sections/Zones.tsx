"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading, SignpostArrow, HandArrow, SpinningCompass } from "@/components/decorations";
import { UtensilsCrossed, Palette, Baby, HeartPulse, Users } from "lucide-react";
import { useRef } from "react";

const ZONES = [
  {
    name: "Food & Beverages",
    color: "#d62828",
    icon: UtensilsCrossed,
    description:
      "A whole avenue of food stalls serving pitha, fuchka, biryani, jilapi, lemonade, and traditional Bengali sweets — with allergy-friendly options marked clearly.",
    rotate: -3,
  },
  {
    name: "Arts & Crafts",
    color: "#2a7de1",
    icon: Palette,
    description:
      "Watch artisans at work, browse stalls of jute and clay, and try your hand at nakshi kantha stitching or pottery on a real kick-wheel.",
    rotate: 2,
  },
  {
    name: "Kids Zone",
    color: "#f4a93d",
    icon: Baby,
    description:
      "Bouncy castles, face painting, carnival games, magic shows, and a storytelling tent — a dedicated, safely fenced space for the youngest guests.",
    rotate: -2,
  },
  {
    name: "Wellness",
    color: "#1b6b3a",
    icon: HeartPulse,
    description:
      "Free blood-pressure checks, gentle yoga sessions, mindfulness circles, and consultations with community health volunteers.",
    rotate: 3,
  },
  {
    name: "Community Initiatives",
    color: "#8e44ad",
    icon: Users,
    description:
      "Meet the organisations behind the festival. Learn about local volunteering opportunities and add your name to a community kindness pledge.",
    rotate: -2,
  },
];

export default function ZonesSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // Parallax depth: signposts drift sideways slightly with scroll
  const shiftLeft = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const shiftRight = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fdf8ee] via-[#fbe9c4]/30 to-[#fdf8ee] paper-grain overflow-hidden"
    >
      {/* Wooden fence at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-12 fence-divider opacity-40" />

      <SectionHeading
        kicker="Walk through five festival zones"
        title="Find your corner of joy"
        subtitle="Five colour-coded zones spread across Rd. 2 & 3 — each one with its own personality, sounds, and flavours."
      />

      {/* Signpost row — all five zones, drifting in parallax */}
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-4 mb-14">
        {ZONES.map((z, i) => (
          <motion.div
            key={z.name}
            style={{ x: i % 2 === 0 ? shiftLeft : shiftRight }}
            className="w-full flex items-center justify-center"
          >
            <SignpostArrow
              label={z.name}
              color={z.color}
              delay={i * 0.1}
              rotate={z.rotate}
            />
          </motion.div>
        ))}
      </div>

      {/* Detailed zone cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ZONES.map((z, i) => {
          const Icon = z.icon;
          return (
            <motion.article
              key={z.name}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, type: "spring", stiffness: 80 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="relative bg-card rounded-2xl shadow-lg hover:shadow-2xl transition-shadow overflow-hidden border-t-4"
              style={{ borderColor: z.color }}
            >
              <div
                className="relative h-28 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${z.color}22 0%, ${z.color}11 100%)`,
                }}
              >
                {/* Pulsing icon */}
                <motion.div
                  animate={{ y: [0, -4, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 3 + (i % 3) * 0.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Icon
                    className="w-16 h-16 opacity-50"
                    style={{ color: z.color }}
                  />
                </motion.div>
                {/* Hand arrow */}
                <HandArrow
                  className="absolute bottom-2 right-3 w-12 h-6"
                  color={z.color}
                />
              </div>
              <div className="p-6">
                <h3
                  className="font-[family-name:var(--font-playfair)] font-bold text-2xl mb-2"
                  style={{ color: z.color }}
                >
                  {z.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {z.description}
                </p>
              </div>
            </motion.article>
          );
        })}

        {/* Map preview as 6th cell */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ y: -8 }}
          className="relative bg-gradient-to-br from-[#1b6b3a] to-[#0e4223] rounded-2xl shadow-lg overflow-hidden text-white p-6 flex flex-col"
        >
          <h3 className="font-[family-name:var(--font-playfair)] font-bold text-2xl mb-2">
            Find your way
          </h3>
          <p className="text-white/80 text-sm mb-4">
            All five zones sit within easy walking distance on Rd. 2 & 3 — pick up a printed map at the entrance, or follow the colour-coded flags.
          </p>
          <div className="flex-1 min-h-[120px] rounded-lg bg-white/10 flex items-center justify-center">
            <MapIllustration />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MapIllustration() {
  return (
    <div className="relative w-full max-w-[260px] aspect-[12/7]">
      <svg viewBox="0 0 240 140" className="w-full h-full">
        {/* Roads */}
        <rect x="0" y="0" width="240" height="140" fill="#fdf8ee" />
        <line x1="0" y1="60" x2="240" y2="60" stroke="#9c7a4d" strokeWidth="6" />
        <line x1="120" y1="0" x2="120" y2="140" stroke="#9c7a4d" strokeWidth="6" />
        <text x="125" y="20" fontFamily="var(--font-poppins), sans-serif" fontSize="9" fill="#2d2417">Rd. 2 & 3</text>

        {/* Zone dots with pulse rings */}
        {[
          { x: 40, y: 40, c: "#d62828", label: "Food" },
          { x: 190, y: 40, c: "#2a7de1", label: "Arts" },
          { x: 40, y: 105, c: "#f4a93d", label: "Kids" },
          { x: 190, y: 105, c: "#1b6b3a", label: "Wellness" },
          { x: 120, y: 100, c: "#8e44ad", label: "Community" },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="9" fill={p.c} className="pulse-ring" style={{ transformOrigin: `${p.x}px ${p.y}px` }} />
            <circle cx={p.x} cy={p.y} r="6" fill={p.c} />
            <text x={p.x + 12} y={p.y + 3} fontSize="8" fontFamily="var(--font-poppins), sans-serif" fill="#2d2417">{p.label}</text>
          </g>
        ))}

        {/* Animated walking path dot */}
        <motion.circle
          r="3"
          fill="#fff"
          stroke="#d62828"
          strokeWidth="1.5"
          animate={{
            cx: [40, 120, 190, 120, 40],
            cy: [40, 60, 40, 100, 40],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
      <div className="absolute bottom-2 right-2">
        <SpinningCompass size={36} />
      </div>
    </div>
  );
}
