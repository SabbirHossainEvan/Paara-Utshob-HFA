"use client";

import { motion } from "framer-motion";

/* ============================================================
   Decorative SVG components — bunting, string lights, petals,
   arches, fence, all inspired by the Paara Utshob poster.
   ============================================================ */

export function BuntingBanner({ className = "" }: { className?: string }) {
  const colors = ["#d62828", "#f4a93d", "#1b6b3a", "#2a7de1", "#8e44ad"];
  return (
    <div className={`relative w-full pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="w-full h-16"
      >
        {/* String */}
        <path
          d="M0 8 Q 600 28 1200 8"
          stroke="#5a3b22"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Pennants */}
        {Array.from({ length: 22 }).map((_, i) => {
          const x = 30 + i * 52;
          const color = colors[i % colors.length];
          return (
            <g
              key={i}
              className="sway-anim"
              style={{ transformOrigin: `${x}px 14px`, animationDelay: `${i * 0.15}s` }}
            >
              <polygon
                points={`${x - 11},12 ${x + 11},12 ${x},44`}
                fill={color}
                stroke="#3a2410"
                strokeWidth="0.5"
              />
              <polygon
                points={`${x - 6},15 ${x + 6},15 ${x},40`}
                fill={color}
                opacity={0.7}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function StringLights({ className = "" }: { className?: string }) {
  const bulbColors = ["#f4a93d", "#d62828", "#1b6b3a", "#2a7de1"];
  return (
    <div className={`absolute top-0 left-0 right-0 pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-12"
      >
        <path
          d="M0 6 Q 600 40 1200 6"
          stroke="#3a2410"
          strokeWidth="1"
          fill="none"
        />
        {Array.from({ length: 28 }).map((_, i) => {
          const x = 22 + i * 41;
          const color = bulbColors[i % bulbColors.length];
          return (
            <g key={i}>
              <line x1={x} y1="6" x2={x} y2="22" stroke="#3a2410" strokeWidth="0.6" />
              <circle
                cx={x}
                cy={28}
                r={4}
                fill={color}
                className="twinkle"
                style={{ color, animationDelay: `${(i % 7) * 0.4}s` }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function FallingPetals({ count = 18 }: { count?: number }) {
  const colors = ["#f4a93d", "#d62828", "#1b6b3a", "#fff", "#f7b8a1"];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 5.5) % 100;
        const delay = (i * 0.7) % 8;
        const duration = 7 + (i % 5);
        const color = colors[i % colors.length];
        const size = 6 + (i % 4) * 2;
        return (
          <span
            key={i}
            className="petal-fall absolute rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: color,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              opacity: 0.7,
            }}
          />
        );
      })}
    </div>
  );
}

/* Curved text "Changing Country through Communities" */
export function CurvedSlogan({ text = "Changing Country through Communities" }) {
  return (
    <div className="relative w-[min(90vw,560px)] h-[80px] mx-auto">
      <svg viewBox="0 0 560 80" className="w-full h-full">
        <defs>
          <path
            id="curveTop"
            d="M 20 70 Q 280 4 540 70"
            fill="none"
          />
        </defs>
        <text
          className="curved-text"
          fill="#1b6b3a"
          style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "0.02em" }}
        >
          <textPath href="#curveTop" startOffset="50%" textAnchor="middle">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

/* Paara Utshob logo — flat cityscape style (buildings + sun + trees) */
export function PaaraUtshobLogo({
  width = 180,
  className = "",
  onDark = false,
}: {
  width?: number;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <svg
      width={width}
      viewBox="0 0 200 120"
      className={className}
      aria-label="Paara Utshob logo"
    >
      {/* Sky background */}
      <rect x="0" y="0" width="200" height="104" rx="10" fill="#7fc4e8" />

      {/* Sun with rays (upper right, peeking behind buildings) */}
      <g>
        <g stroke="#f4a93d" strokeWidth="2" strokeLinecap="round">
          <line x1="178" y1="14" x2="178" y2="6" />
          <line x1="190" y1="22" x2="196" y2="20" />
          <line x1="190" y1="34" x2="196" y2="38" />
          <line x1="166" y1="22" x2="160" y2="20" />
          <line x1="166" y1="34" x2="160" y2="38" />
        </g>
        <circle cx="178" cy="28" r="10" fill="#f4a93d" />
      </g>

      {/* Tree on left */}
      <g>
        <rect x="20" y="78" width="5" height="14" fill="#5a3b22" />
        <circle cx="22" cy="74" r="13" fill="#1b6b3a" />
        <circle cx="22" cy="68" r="9" fill="#2d8b4e" />
      </g>

      {/* Building cluster — center */}
      {/* Left darker building */}
      <rect x="44" y="52" width="34" height="52" fill="#3a3a8c" rx="2" />
      {/* White square windows on left building */}
      <rect x="50" y="60" width="6" height="6" fill="#ffffff" />
      <rect x="62" y="60" width="6" height="6" fill="#ffffff" />
      <rect x="50" y="72" width="6" height="6" fill="#ffffff" />
      <rect x="62" y="72" width="6" height="6" fill="#ffffff" />
      <rect x="50" y="84" width="6" height="6" fill="#ffffff" />
      <rect x="62" y="84" width="6" height="6" fill="#ffffff" />

      {/* Middle taller building (dark purple/indigo) */}
      <rect x="80" y="40" width="36" height="64" fill="#2d2466" rx="2" />
      {/* Windows on middle building */}
      <rect x="86" y="48" width="6" height="6" fill="#ffffff" />
      <rect x="98" y="48" width="6" height="6" fill="#ffffff" />
      <rect x="104" y="48" width="6" height="6" fill="#ffffff" />
      <rect x="86" y="60" width="6" height="6" fill="#ffffff" />
      <rect x="98" y="60" width="6" height="6" fill="#ffffff" />
      <rect x="104" y="60" width="6" height="6" fill="#ffffff" />
      <rect x="86" y="72" width="6" height="6" fill="#ffffff" />
      <rect x="98" y="72" width="6" height="6" fill="#ffffff" />
      <rect x="104" y="72" width="6" height="6" fill="#ffffff" />
      <rect x="86" y="84" width="6" height="6" fill="#ffffff" />
      <rect x="98" y="84" width="6" height="6" fill="#ffffff" />
      <rect x="104" y="84" width="6" height="6" fill="#ffffff" />

      {/* Right lighter indigo building */}
      <rect x="118" y="56" width="40" height="48" fill="#5b5fae" rx="2" />
      {/* Windows on right building */}
      <rect x="124" y="64" width="6" height="6" fill="#ffffff" />
      <rect x="136" y="64" width="6" height="6" fill="#ffffff" />
      <rect x="146" y="64" width="6" height="6" fill="#ffffff" />
      <rect x="124" y="76" width="6" height="6" fill="#ffffff" />
      <rect x="136" y="76" width="6" height="6" fill="#ffffff" />
      <rect x="146" y="76" width="6" height="6" fill="#ffffff" />
      <rect x="124" y="88" width="6" height="6" fill="#ffffff" />
      <rect x="136" y="88" width="6" height="6" fill="#ffffff" />
      <rect x="146" y="88" width="6" height="6" fill="#ffffff" />

      {/* Small bush on right edge */}
      <g>
        <rect x="170" y="92" width="4" height="6" fill="#5a3b22" />
        <circle cx="172" cy="92" r="6" fill="#1b6b3a" />
        <circle cx="176" cy="94" r="4" fill="#2d8b4e" />
      </g>

      {/* Red ground strip */}
      <rect x="0" y="100" width="200" height="6" rx="0" fill="#d62828" />

      {/* Paara Utshob text below */}
      <text
        x="100"
        y="118"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontWeight="800"
        fontSize="11"
        fill={onDark ? "#f4a93d" : "#1b6b3a"}
        letterSpacing="0.08em"
      >
        PAARA UTSHOB
      </text>
    </svg>
  );
}

/* Heroes for All — Warriors of Change logo (stylized) */
export function HeroesForAllLogo({ width = 160, className = "" }: { width?: number; className?: string }) {
  return (
    <svg
      width={width}
      viewBox="0 0 200 120"
      className={className}
      aria-label="Heroes for All logo"
    >
      {/* Hand + heart */}
      <g transform="translate(28 24)">
        <path
          d="M 4 56 Q 14 30 30 30 Q 44 30 44 44 L 44 60 Q 44 78 30 78 L 16 78 Q 4 78 4 70 Z"
          fill="#d62828"
        />
        <path
          d="M 24 12 L 27 4 L 30 12 L 38 12 L 32 18 L 35 26 L 27 22 L 19 26 L 22 18 L 16 12 Z"
          fill="#f4a93d"
        />
      </g>
      {/* Text */}
      <text
        x="120"
        y="48"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontWeight="800"
        fontSize="16"
        fill="#d62828"
      >
        heroes for all
      </text>
      <text
        x="120"
        y="68"
        textAnchor="middle"
        fontFamily="var(--font-poppins), sans-serif"
        fontWeight="500"
        fontSize="9"
        fill="#2d2417"
        letterSpacing="0.18em"
      >
        WARRIORS OF CHANGE
      </text>
    </svg>
  );
}

export function BaridharaSocietyLogo({ width = 140, className = "" }: { width?: number; className?: string }) {
  return (
    <svg
      width={width}
      viewBox="0 0 200 100"
      className={className}
      aria-label="Baridhara Society"
    >
      <circle cx="100" cy="50" r="40" fill="none" stroke="#1b6b3a" strokeWidth="2" />
      <circle cx="100" cy="50" r="34" fill="none" stroke="#1b6b3a" strokeWidth="0.5" />
      <text
        x="100"
        y="42"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontWeight="700"
        fontSize="11"
        fill="#1b6b3a"
      >
        BARIDHARA
      </text>
      <text
        x="100"
        y="56"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontWeight="700"
        fontSize="11"
        fill="#1b6b3a"
      >
        SOCIETY
      </text>
      <text
        x="100"
        y="72"
        textAnchor="middle"
        fontFamily="var(--font-poppins), sans-serif"
        fontWeight="500"
        fontSize="6"
        fill="#2d2417"
        letterSpacing="0.2em"
      >
        EST. 1992
      </text>
    </svg>
  );
}

export function DNCCLogo({ width = 130, className = "" }: { width?: number; className?: string }) {
  return (
    <svg
      width={width}
      viewBox="0 0 200 100"
      className={className}
      aria-label="Dhaka North City Corporation"
    >
      <circle cx="100" cy="50" r="36" fill="#1b6b3a" />
      <circle cx="100" cy="50" r="32" fill="none" stroke="#f4a93d" strokeWidth="1" />
      <text
        x="100"
        y="40"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontWeight="700"
        fontSize="9"
        fill="#f4a93d"
        letterSpacing="0.06em"
      >
        DHAKA NORTH
      </text>
      <text
        x="100"
        y="52"
        textAnchor="middle"
        fontFamily="var(--font-poppins), sans-serif"
        fontWeight="600"
        fontSize="7"
        fill="#fff"
        letterSpacing="0.1em"
      >
        CITY CORPORATION
      </text>
      <text
        x="100"
        y="64"
        textAnchor="middle"
        fontFamily="var(--font-poppins), sans-serif"
        fontWeight="500"
        fontSize="6"
        fill="#f4a93d"
        letterSpacing="0.1em"
      >
        GOVERNMENT OF BANGLADESH
      </text>
    </svg>
  );
}

/* Arrow-shaped signpost used in the "Event Zones" section */
export function SignpostArrow({
  label,
  color,
  delay = 0,
  rotate = -3,
}: {
  label: string;
  color: string;
  delay?: number;
  rotate?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40, rotate: rotate - 8 }}
      whileInView={{ opacity: 1, x: 0, rotate }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay, type: "spring", stiffness: 60 }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      className="relative inline-flex items-center gap-2 px-6 py-3 shadow-md"
      style={{ background: color, clipPath: "polygon(0% 50%, 12% 0%, 100% 0%, 100% 100%, 12% 100%)" }}
    >
      <span className="ml-6 font-semibold text-white tracking-wide">{label}</span>
    </motion.div>
  );
}

/* Hand-drawn arrow accent */
export function HandArrow({ className = "", color = "#d62828" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 30" className={className} fill="none">
      <path
        d="M 4 15 Q 30 4 70 14"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 60 8 L 72 14 L 64 22"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Section heading with script + serif combo */
export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className={`mb-12 ${align === "center" ? "text-center mx-auto max-w-4xl" : "text-left max-w-2xl"}`}
    >
      {kicker && (
        <p
          className="font-[family-name:var(--font-caveat)] text-3xl md:text-4xl mb-3 font-bold"
          style={{ color: "#d62828" }}
        >
          {kicker}
        </p>
      )}
      <h2 className="font-[family-name:var(--font-playfair)] font-bold text-3xl md:text-5xl text-foreground leading-tight text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto text-pretty">
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-[3px] w-24 bg-gradient-to-r from-primary via-chart-3 to-accent rounded-full ${align === "center" ? "mx-auto" : ""}`} />
    </motion.div>
  );
}

/* Floral corner decoration */
export function FloralCorner({ position = "tl", className = "" }: { position?: "tl" | "tr" | "bl" | "br"; className?: string }) {
  const rotation = {
    tl: 0,
    tr: 90,
    bl: -90,
    br: 180,
  }[position];
  const posClass = {
    tl: "top-0 left-0",
    tr: "top-0 right-0",
    bl: "bottom-0 left-0",
    br: "bottom-0 right-0",
  }[position];
  return (
    <svg
      viewBox="0 0 100 100"
      className={`absolute w-16 h-16 opacity-30 pointer-events-none ${posClass} ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path d="M 4 4 Q 40 0 50 40 Q 60 4 96 4" fill="none" stroke="#1b6b3a" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="4" fill="#d62828" />
      <circle cx="35" cy="14" r="3" fill="#f4a93d" />
      <circle cx="14" cy="35" r="3" fill="#1b6b3a" />
      <path d="M 4 4 L 18 18" stroke="#1b6b3a" strokeWidth="0.8" />
    </svg>
  );
}

/* ============================================================
   New animated components
   ============================================================ */

/* Butterfly with flapping wings, flying in a meandering path */
export function Butterfly({ className = "", color = "#d62828", delay = 0, scale = 1 }) {
  return (
    <div
      className={`absolute pointer-events-none butterfly-anim ${className}`}
      style={{ animationDelay: `${delay}s`, transform: `scale(${scale})` }}
    >
      <svg width="44" height="32" viewBox="0 0 44 32">
        <g className="wing-flap" style={{ transformOrigin: "22px 16px" }}>
          {/* Left wings */}
          <path
            d="M 22 16 Q 6 4 2 14 Q 4 22 22 16 Z"
            fill={color}
            opacity="0.9"
          />
          <path
            d="M 22 16 Q 8 22 6 28 Q 16 28 22 16 Z"
            fill={color}
            opacity="0.7"
          />
          {/* Right wings */}
          <path
            d="M 22 16 Q 38 4 42 14 Q 40 22 22 16 Z"
            fill={color}
            opacity="0.9"
          />
          <path
            d="M 22 16 Q 36 22 38 28 Q 28 28 22 16 Z"
            fill={color}
            opacity="0.7"
          />
        </g>
        {/* Body */}
        <ellipse cx="22" cy="16" rx="1.6" ry="6" fill="#2d2417" />
        <circle cx="22" cy="9" r="1.6" fill="#2d2417" />
        {/* Antennae */}
        <path d="M 22 8 Q 19 4 17 3" stroke="#2d2417" strokeWidth="0.8" fill="none" />
        <path d="M 22 8 Q 25 4 27 3" stroke="#2d2417" strokeWidth="0.8" fill="none" />
      </svg>
    </div>
  );
}

/* Bird flying across the screen (silhouette) */
export function FlyingBird({ className = "", delay = 0, duration = 22 }) {
  return (
    <div
      className={`absolute pointer-events-none bird-fly ${className}`}
      style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    >
      <svg width="28" height="14" viewBox="0 0 28 14">
        <motion.path
          animate={{
            d: [
              "M 2 8 Q 8 2 14 8 Q 20 2 26 8",
              "M 2 6 Q 8 12 14 6 Q 20 12 26 6",
              "M 2 8 Q 8 2 14 8 Q 20 2 26 8",
            ],
          }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
          fill="none"
          stroke="#2d2417"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* Rising lanterns (for footer) */
export function RisingLanterns({ count = 8 }) {
  const colors = ["#d62828", "#f4a93d", "#1b6b3a", "#f7c454"];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * (100 / count)) + ((i * 37) % 6); // deterministic
        const delay = (i * 1.4) % 10;
        const duration = 8 + (i % 4) * 2;
        const color = colors[i % colors.length];
        const size = 14 + (i % 3) * 4;
        return (
          <div
            key={i}
            className="absolute rise-anim"
            style={{
              left: `${left}%`,
              bottom: 0,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            <svg width={size} height={size * 1.4} viewBox="0 0 20 28">
              <ellipse cx="10" cy="14" rx="9" ry="11" fill={color} opacity="0.85" />
              <rect x="7" y="2" width="6" height="3" rx="1" fill="#2d2417" />
              <rect x="8" y="25" width="4" height="3" fill="#f4a93d" />
              <line x1="10" y1="2" x2="10" y2="0" stroke="#2d2417" strokeWidth="0.6" />
              {/* Tassel */}
              <line x1="10" y1="28" x2="10" y2="32" stroke="#f4a93d" strokeWidth="0.6" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/* Marquee banner between sections */
export function MarqueeBanner({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  const symbols = ["✦", "❋", "✿", "★"];
  return (
    <div className="relative w-full overflow-hidden py-3 bg-gradient-to-r from-primary via-[#0e4223] to-primary text-primary-foreground">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-6 font-[family-name:var(--font-caveat)] text-2xl md:text-3xl whitespace-nowrap"
          >
            <span style={{ color: "#f4a93d" }}>{symbols[i % symbols.length]}</span>
            {item}
          </span>
        ))}
      </div>
      {/* Edge fades */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary to-transparent pointer-events-none" />
    </div>
  );
}

/* Animated sun with rotating rays */
export function AnimatedSun({ className = "", size = 120 }) {
  return (
    <div
      className={`relative pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full">
        {/* Rotating rays */}
        <g className="ray-spin" style={{ transformOrigin: "60px 60px" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="60"
              y1="6"
              x2="60"
              y2="20"
              stroke="#f4a93d"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${i * 30} 60 60)`}
            />
          ))}
        </g>
        {/* Sun body */}
        <motion.circle
          cx="60"
          cy="60"
          r="22"
          fill="#f4a93d"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "60px 60px" }}
        />
        <circle cx="60" cy="60" r="22" fill="none" stroke="#e07e1d" strokeWidth="1.5" />
        {/* Face */}
        <circle cx="52" cy="56" r="2.5" fill="#2d2417" />
        <circle cx="68" cy="56" r="2.5" fill="#2d2417" />
        <path d="M 52 66 Q 60 72 68 66" stroke="#2d2417" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* Floating heart that drifts up and fades */
export function FloatingHeart({ className = "", color = "#d62828", delay = 0 }) {
  return (
    <div
      className={`absolute pointer-events-none float-up-fade ${className}`}
      style={{ animationDelay: `${delay}s`, color }}
    >
      <svg width="22" height="20" viewBox="0 0 22 20">
        <path
          d="M 11 18 L 2 9 Q 0 5 4 3 Q 8 3 11 7 Q 14 3 18 3 Q 22 5 20 9 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

/* Spinning compass needle */
export function SpinningCompass({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60">
      <circle cx="30" cy="30" r="28" fill="none" stroke="#2d2417" strokeWidth="1.2" />
      <circle cx="30" cy="30" r="24" fill="none" stroke="#1b6b3a" strokeWidth="0.5" />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "30px 30px" }}
      >
        <polygon points="30,6 33,30 30,32 27,30" fill="#d62828" />
        <polygon points="30,54 33,30 30,28 27,30" fill="#2d2417" />
        <circle cx="30" cy="30" r="2.5" fill="#f4a93d" stroke="#2d2417" strokeWidth="0.6" />
      </motion.g>
      <text x="30" y="14" textAnchor="middle" fontSize="6" fontWeight="700" fill="#2d2417">N</text>
    </svg>
  );
}

/* Animated underline that draws in on view */
export function DrawUnderline({ color = "#d62828", className = "" }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`h-[3px] rounded-full origin-left ${className}`}
      style={{ background: color }}
    />
  );
}

/* Star burst (used on highlight hover etc) */
export function StarBurst({ className = "", color = "#f4a93d" }) {
  return (
    <motion.svg
      initial={{ scale: 0, rotate: -20, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
      className={className}
      viewBox="0 0 40 40"
    >
      <g>
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="20"
            y1="20"
            x2="20"
            y2="2"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${i * 45} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="4" fill={color} />
      </g>
    </motion.svg>
  );
}
