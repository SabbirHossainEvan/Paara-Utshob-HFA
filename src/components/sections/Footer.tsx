"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BuntingBanner, RisingLanterns } from "@/components/decorations";
import { Phone, MapPin, CalendarDays } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#1b6b3a] to-[#0e4223] text-[#fdf8ee] overflow-hidden">
      {/* Rising lanterns animation */}
      <RisingLanterns count={10} />

      <div className="absolute top-0 left-0 right-0 opacity-80">
        <BuntingBanner />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 pt-28 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center mb-6"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/paara-logo.png"
              alt="Paara Utshob Community Festival"
              width={520}
              height={216}
              unoptimized
              className="h-auto w-[250px] md:w-[300px] drop-shadow-md"
            />
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-[family-name:var(--font-shadow)] text-3xl md:text-5xl mb-3 text-glow-gold"
        >
          See you at Paara Utshob
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center mt-6 text-sm md:text-base"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-2"
          >
            <motion.span
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <CalendarDays className="w-5 h-5" style={{ color: "#f4a93d" }} />
            </motion.span>
            <span>4 December 2026 · 11:00 AM</span>
          </motion.div>
          <div className="hidden sm:block w-px h-5 bg-white/30" />
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-2"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MapPin className="w-5 h-5" style={{ color: "#f4a93d" }} />
            </motion.span>
            <span>Baridhara Diplomatic Zone, Dhaka</span>
          </motion.div>
          <div className="hidden sm:block w-px h-5 bg-white/30" />
          <motion.a
            href="tel:01320-760644"
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-2 hover:text-[#f4a93d] transition-colors"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Phone className="w-5 h-5" style={{ color: "#f4a93d" }} />
            </motion.span>
            <span>01320-760644</span>
          </motion.a>
        </motion.div>

        {/* Shimmering slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 font-[family-name:var(--font-caveat)] text-xl md:text-2xl"
        >
          <span className="shimmer-text font-bold">
            "Celebrating the Spirit of Kindness &amp; Care"
          </span>
        </motion.p>

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/60">
          <p>© 2026 Heroes for All · Warriors of Change. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Curated by Heroes for All</span>
            <span className="hidden sm:inline">·</span>
            <span>In collaboration with Baridhara Society &amp; DNCC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
