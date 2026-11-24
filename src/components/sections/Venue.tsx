"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/decorations";
import { MapPin, Clock, Calendar, Navigation, Phone } from "lucide-react";

export default function VenueSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fdf8ee] to-[#fbe9c4]/40 paper-grain overflow-hidden">
      <SectionHeading
        kicker="Where the celebration lives"
        title="Rd. 2 & 3, Baridhara Diplomatic Zone"
        subtitle="Set in one of Dhaka's most green and quiet neighbourhoods, the festival stretches along two connected avenues in the heart of the diplomatic zone."
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        {/* Map card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative bg-card rounded-3xl border-2 border-[#ead9b6] shadow-xl overflow-hidden"
        >
          <div className="relative h-80 md:h-96 bg-gradient-to-br from-[#d6e8c9] via-[#a8d8e8] to-[#e0ebee]">
            {/* Animated map */}
            <svg viewBox="0 0 400 320" className="w-full h-full">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9bbf9b" strokeWidth="0.5" opacity="0.4" />
                </pattern>
              </defs>
              <rect width="400" height="320" fill="url(#grid)" />

              {/* Water body */}
              <path d="M 0 240 Q 100 220 200 250 T 400 230 L 400 320 L 0 320 Z" fill="#7fb4d6" opacity="0.7" />
              <motion.text
                x="50" y="290"
                fontFamily="var(--font-caveat), cursive"
                fontSize="20"
                fill="#2a5470"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                Banani Lake
              </motion.text>

              {/* Roads — drawing animation */}
              <motion.line
                x1="0" y1="140" x2="400" y2="140"
                stroke="#c79a5d"
                strokeWidth="14"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
                strokeLinecap="round"
              />
              <motion.line
                x1="200" y1="0" x2="200" y2="320"
                stroke="#c79a5d"
                strokeWidth="14"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
                strokeLinecap="round"
              />
              <motion.line
                x1="0" y1="60" x2="400" y2="60"
                stroke="#c79a5d"
                strokeWidth="6"
                opacity={0.6}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.8 }}
              />
              <motion.line
                x1="0" y1="220" x2="400" y2="220"
                stroke="#c79a5d"
                strokeWidth="6"
                opacity={0.6}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 1 }}
              />

              {/* Trees scattered — gentle sway */}
              {[[40, 40], [340, 40], [40, 100], [340, 100], [60, 200], [320, 200]].map(([x, y], i) => (
                <motion.g
                  key={i}
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: `${x}px ${y + 8}px` }}
                >
                  <circle cx={x} cy={y} r="9" fill="#1b6b3a" opacity="0.8" />
                  <circle cx={x} cy={y} r="5" fill="#2d8b4e" />
                </motion.g>
              ))}

              {/* Buildings */}
              <g opacity="0.7">
                <rect x="100" y="80" width="30" height="20" fill="#9bbf9b" />
                <rect x="240" y="80" width="40" height="20" fill="#9bbf9b" />
                <rect x="100" y="170" width="30" height="20" fill="#9bbf9b" />
                <rect x="240" y="170" width="40" height="20" fill="#9bbf9b" />
              </g>

              {/* Festival area marker with pulse rings */}
              <g>
                <motion.circle
                  cx="200" cy="140" r="36" fill="#d62828" opacity="0.2"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                  style={{ transformOrigin: "200px 140px" }}
                />
                <motion.circle
                  cx="200" cy="140" r="22" fill="#d62828" opacity="0.3"
                  animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
                  style={{ transformOrigin: "200px 140px" }}
                />
                <circle cx="200" cy="140" r="14" fill="#d62828" />
                <path d="M 200 134 L 200 146 M 194 140 L 206 140" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              <text x="220" y="125" fontFamily="var(--font-caveat), cursive" fontSize="22" fill="#d62828">Paara Utshob</text>

              {/* Labels */}
              <text x="10" y="155" fontFamily="var(--font-poppins), sans-serif" fontSize="10" fill="#5a3b22" fontWeight="600">Rd. 2</text>
              <text x="208" y="20" fontFamily="var(--font-poppins), sans-serif" fontSize="10" fill="#5a3b22" fontWeight="600">Rd. 3</text>
            </svg>

            {/* Floating pin */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full"
            >
              <div className="relative">
                <svg width="36" height="48" viewBox="0 0 36 48">
                  <path d="M18 2 C 9 2 3 8 3 17 C 3 28 18 46 18 46 C 18 46 33 28 33 17 C 33 8 27 2 18 2 Z" fill="#d62828" stroke="#fff" strokeWidth="2" />
                  <circle cx="18" cy="17" r="6" fill="#fff" />
                  <circle cx="18" cy="17" r="3" fill="#d62828" />
                </svg>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Info card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-card rounded-3xl border-2 border-[#ead9b6] shadow-xl p-8 md:p-10 flex flex-col gap-6"
        >
          <h3 className="font-[family-name:var(--font-playfair)] font-bold text-2xl md:text-3xl text-foreground">
            Plan your visit
          </h3>

          <InfoRow icon={<Calendar className="w-5 h-5" />} label="Date" value="4 December 2026" delay={0.1} />
          <InfoRow icon={<Clock className="w-5 h-5" />} label="Inauguration" value="11:00 AM onwards" delay={0.2} />
          <InfoRow icon={<MapPin className="w-5 h-5" />} label="Venue" value="Rd. 2 & 3, Baridhara Diplomatic Zone, Dhaka" delay={0.3} />
          <InfoRow icon={<Navigation className="w-5 h-5" />} label="Nearest landmark" value="Baridhara Society Park entrance" delay={0.4} />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-2 pt-6 border-t border-[#ead9b6]"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold mb-2">
              Getting there
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Look for the colour-coded flags at the Baridhara Society Park entrance
              on Rd. 2. Free street parking is available along Rd. 3 after 9:30 AM.
              The festival area is fully pedestrianised from 10:30 AM until 9:00 PM.
            </p>
          </motion.div>

          <motion.a
            href="https://www.google.com/maps/search/?api=1&query=Baridhara+Diplomatic+Zone+Dhaka"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-md hover:shadow-xl transition-all"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MapPin className="w-4 h-4" />
            </motion.span>
            Open in Google Maps
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value, delay = 0 }: { icon: React.ReactNode; label: string; value: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ x: 6 }}
      className="flex items-start gap-3"
    >
      <motion.div
        whileHover={{ scale: 1.15, rotate: 8 }}
        className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0"
      >
        {icon}
      </motion.div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">{label}</p>
        <p className="font-[family-name:var(--font-bitter)] font-semibold text-foreground">{value}</p>
      </div>
    </motion.div>
  );
}
