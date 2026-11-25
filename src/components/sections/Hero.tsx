"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import {
  BuntingBanner,
  StringLights,
  FallingPetals,
  CurvedSlogan,
  AnimatedSun,
  Butterfly,
  FlyingBird,
} from "@/components/decorations";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const gateScale = useTransform(scrollYProgress, [0, 0.08], [1, 1.4]);
  const gateOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  // Parallax: clouds drift slower than the foreground when scrolling
  const cloudsY = useTransform(scrollYProgress, [0, 0.2], [0, -80]);
  const sunY = useTransform(scrollYProgress, [0, 0.15], [0, -40]);
  const titleY = useTransform(scrollYProgress, [0, 0.08], [0, -60]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
    document.body.style.overflow = opened ? "" : "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [opened]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#5fa8d3] via-[#a8d8e8] to-[#fdf8ee]">
      {/* Sun with rotating rays */}
      <motion.div
        style={{ y: sunY }}
        className="absolute top-[12%] left-1/2 -translate-x-1/2 z-0"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.4 }}
        >
          <div className="relative">
            <div className="absolute inset-0 -m-10 rounded-full bg-[#f4a93d]/30 blur-3xl animate-pulse" />
            <AnimatedSun size={180} />
          </div>
        </motion.div>
      </motion.div>

      {/* Birds flying across */}
      <FlyingBird className="top-[20%] left-0 z-5" delay={2} duration={24} />
      <FlyingBird className="top-[26%] left-0 z-5" delay={9} duration={28} />
      <FlyingBird className="top-[14%] left-0 z-5" delay={16} duration={22} />

      {/* Clouds with parallax */}
      <motion.div style={{ y: cloudsY }} className="absolute inset-0 z-1">
        <motion.div
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[8%] w-32 h-10 rounded-full bg-white/60 blur-sm"
        />
        <motion.div
          animate={{ x: [0, -40, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] right-[10%] w-44 h-12 rounded-full bg-white/70 blur-sm"
        />
        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] left-[40%] w-20 h-8 rounded-full bg-white/55 blur-sm"
        />
      </motion.div>

      {/* Butterflies floating around */}
      <Butterfly className="top-[34%] left-[14%]" color="#d62828" delay={0.5} scale={1} />
      <Butterfly className="top-[42%] right-[16%]" color="#f4a93d" delay={3.5} scale={0.85} />
      <Butterfly className="top-[52%] left-[28%]" color="#8e44ad" delay={6.5} scale={0.7} />

      <StringLights />

      <div className="absolute top-[60px] left-0 right-0 z-10">
        <BuntingBanner />
      </div>

      <FallingPetals count={26} />

      <motion.div
        style={{ scale: gateScale, opacity: gateOpacity }}
        className="absolute inset-x-0 bottom-0 z-10"
      >
        <WoodenGate opened={opened} />
      </motion.div>

      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-20 flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-32 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4, type: "spring", stiffness: 80 }}
          className="my-3"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/paara-logo.png"
              alt="Paara Utshob Community Festival"
              width={520}
              height={216}
              priority
              unoptimized
              className="h-auto w-[min(84vw,520px)] drop-shadow-md"
            />
          </motion.div>
        </motion.div>

        {opened && <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col items-center"
        >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <CurvedSlogan />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-[family-name:var(--font-caveat)] text-2xl md:text-3xl text-foreground/80 mb-4"
        >
          Celebrating the Spirit of Kindness &amp; Care
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.5, type: "spring", stiffness: 100 }}
          className="relative inline-block"
        >
          {/* Brushstroke banner with subtle wave motion */}
          <motion.svg
            viewBox="0 0 400 90"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            animate={{ y: [0, -3, 0], rotate: [0, 0.5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M 8 45 Q 200 8 392 45 Q 200 80 8 45 Z"
              fill="#1b6b3a"
            />
            <path
              d="M 30 45 Q 200 18 370 45"
              stroke="#0e4223"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          </motion.svg>
          <h1 className="relative px-10 py-3 font-[family-name:var(--font-shadow)] text-4xl md:text-6xl text-white text-glow-gold tracking-wide">
            You are invited
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-foreground"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex items-center gap-3"
          >
            <CalendarIcon />
            <div className="text-left">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">When</p>
              <p className="font-[family-name:var(--font-playfair)] font-bold text-xl md:text-2xl">4 Dec, 2026</p>
            </div>
          </motion.div>
          <div className="hidden sm:block w-px h-12 bg-foreground/30" />
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex items-center gap-3"
          >
            <PinIcon />
            <div className="text-left">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Where</p>
              <p className="font-[family-name:var(--font-playfair)] font-bold text-xl md:text-2xl">Baridhara Diplomatic Zone</p>
            </div>
          </motion.div>
        </motion.div>
        </motion.div>}

        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpened(true)}
          className="mt-10 group relative inline-flex items-center gap-2 px-7 py-3 rounded-full bg-foreground text-background font-semibold shadow-lg hover:shadow-2xl transition-all overflow-hidden"
        >
          {/* Ripple effect on hover */}
          <motion.span
            className="absolute inset-0 rounded-full bg-[#f4a93d] opacity-0 group-hover:opacity-30"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1.4 }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative">
            {opened ? "Gate Opened" : "Open The Gate of Kindnes"}
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="relative"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </motion.div>

      {opened && <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-1 text-foreground/70"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>}
    </section>
  );
}

function CalendarIcon() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" className="float-anim">
      <rect x="6" y="10" width="30" height="28" rx="4" fill="#f4a93d" stroke="#2d2417" strokeWidth="1.5" />
      <rect x="6" y="10" width="30" height="8" rx="4" fill="#d62828" />
      <line x1="13" y1="6" x2="13" y2="14" stroke="#2d2417" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="29" y1="6" x2="29" y2="14" stroke="#2d2417" strokeWidth="2.5" strokeLinecap="round" />
      <text x="21" y="32" textAnchor="middle" fontFamily="var(--font-playfair), serif" fontWeight="800" fontSize="12" fill="#2d2417">4</text>
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="32" height="42" viewBox="0 0 32 42" className="float-anim" style={{ animationDelay: "0.5s" }}>
      <path d="M16 2 C 8 2 2 8 2 16 C 2 26 16 40 16 40 C 16 40 30 26 30 16 C 30 8 24 2 16 2 Z" fill="#d62828" stroke="#2d2417" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="6" fill="#fff" />
      <circle cx="16" cy="16" r="3" fill="#d62828" />
    </svg>
  );
}

function WoodenGate({ opened }: { opened: boolean }) {
  return (
    <div className="relative w-full h-[55vh] pointer-events-none">
      {/* Festival scene behind the gate, revealed when opened */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f3e3c0] via-[#e8c989] to-[#c79a5d]" />
        {/* Crowd silhouette */}
        <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" className="absolute bottom-0 w-full h-1/2">
          {/* Trees with subtle sway */}
          <g opacity="0.7">
            {[80, 240, 400, 700, 920, 1100].map((x, i) => (
              <motion.g
                key={i}
                animate={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: `${x + 3}px 140px` }}
              >
                <rect x={x} y="100" width="6" height="40" fill="#5a3b22" />
                <circle cx={x + 3} cy="95" r="22" fill="#1b6b3a" />
                <circle cx={x + 3} cy="85" r="14" fill="#2d8b4e" />
              </motion.g>
            ))}
          </g>
          {/* Crowd — heads bobbing */}
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 50 + i * 65 + ((i % 3) * 8);
            const headColor = ["#f4a93d", "#d62828", "#1b6b3a", "#8e44ad"][i % 4];
            const clothColor = ["#d62828", "#1b6b3a", "#f4a93d", "#2a7de1"][i % 4];
            return (
              <motion.g
                key={i}
                opacity="0.85"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 1.5 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.1 }}
              >
                <circle cx={x} cy="170" r="8" fill={headColor} />
                <path d={`M ${x - 12} 200 L ${x - 8} 175 L ${x + 8} 175 L ${x + 12} 200 Z`} fill={clothColor} />
              </motion.g>
            );
          })}
          {/* Stalls */}
          <g opacity="0.8">
            <rect x="540" y="120" width="80" height="60" fill="#d62828" />
            <path d="M 530 120 L 580 100 L 630 120 Z" fill="#1b6b3a" />
            <rect x="780" y="125" width="70" height="55" fill="#f4a93d" />
            <path d="M 770 125 L 815 105 L 860 125 Z" fill="#8e44ad" />
          </g>
          {/* Smoke from stalls */}
          <motion.path
            d="M 570 100 Q 568 80 575 70 Q 580 60 575 50"
            stroke="#fff"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
            animate={{ y: [0, -20, -40], opacity: [0.5, 0.3, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </svg>
        {/* String lights across the festival scene */}
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute top-2 w-full h-12 opacity-80">
          <path d="M 0 8 Q 600 40 1200 8" stroke="#3a2410" strokeWidth="1" fill="none" />
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={20 + i * 50} cy={28} r={3} fill={["#f4a93d", "#d62828", "#1b6b3a", "#2a7de1"][i % 4]} className="twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
        </svg>
      </div>

      {/* Archway frame */}
      <div className="absolute inset-x-0 bottom-0 h-full flex justify-center pointer-events-none">
        <div className="w-[90%] max-w-5xl h-full arch-border bg-gradient-to-b from-transparent to-[#5a3b22]/40" />
      </div>

      {/* Left gate panel */}
      <motion.div
        animate={{ x: opened ? "-105%" : "0%", rotate: opened ? -8 : 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 bottom-0 w-1/2 h-full origin-left"
        style={{ zIndex: opened ? 1 : 20 }}
      >
        <GatePanel side="left" />
      </motion.div>

      {/* Right gate panel */}
      <motion.div
        animate={{ x: opened ? "105%" : "0%", rotate: opened ? 8 : 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 bottom-0 w-1/2 h-full origin-right"
        style={{ zIndex: opened ? 1 : 20 }}
      >
        <GatePanel side="right" />
      </motion.div>
    </div>
  );
}

function GatePanel({ side }: { side: "left" | "right" }) {
  return (
    <div className="w-full h-full relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#7a4f2c] to-[#5a3b22]" />
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 w-px bg-[#3a2410]"
          style={{ left: `${(i + 1) * (100 / 7)}%` }}
        />
      ))}
      <svg viewBox="0 0 200 400" preserveAspectRatio="none" className="absolute top-0 w-full h-full">
        <path d="M 0 0 L 200 0 L 200 40 Q 100 60 0 40 Z" fill="#fdf8ee" />
        <path d="M 0 40 Q 100 60 200 40" fill="none" stroke="#3a2410" strokeWidth="2" />
      </svg>
      <div className="absolute top-1/4 left-4 right-4 h-3 bg-[#3a2410]" />
      <div className="absolute bottom-1/3 left-4 right-4 h-3 bg-[#3a2410]" />
      <div className="absolute inset-y-1/4 left-6 right-6">
        <div className="absolute top-0 left-0 w-full h-2 bg-[#3a2410] origin-left rotate-12" />
        <div className="absolute top-0 left-0 w-full h-2 bg-[#3a2410] origin-left -rotate-12" />
      </div>
      <div className={`absolute top-6 ${side === "left" ? "left-3" : "right-3"} w-4 h-4 rounded-full bg-[#1a0e05] shadow-inner`} />
      <div className={`absolute bottom-6 ${side === "left" ? "left-3" : "right-3"} w-4 h-4 rounded-full bg-[#1a0e05] shadow-inner`} />
    </div>
  );
}
