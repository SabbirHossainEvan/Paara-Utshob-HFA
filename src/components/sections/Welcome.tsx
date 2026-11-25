"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  SectionHeading,
  FloralCorner,
  CurvedSlogan,
  FloatingHeart,
} from "@/components/decorations";

export default function WelcomeSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fdf8ee] to-[#fbe9c4]/30 paper-grain overflow-hidden">
      <FloralCorner position="tl" />
      <FloralCorner position="tr" />
      <FloralCorner position="bl" />
      <FloralCorner position="br" />

      {/* Floating hearts drifting up */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: "absolute", left: "18%", bottom: 0 }}>
          <FloatingHeart color="#d62828" delay={2.1} />
        </div>
        <div style={{ position: "absolute", left: "62%", bottom: 0 }}>
          <FloatingHeart color="#f4a93d" delay={4.5} />
        </div>
        <div style={{ position: "absolute", left: "82%", bottom: 0 }}>
          <FloatingHeart color="#1b6b3a" delay={1.2} />
        </div>
        <div style={{ position: "absolute", left: "32%", bottom: 0 }}>
          <FloatingHeart color="#d62828" delay={3.8} />
        </div>
        <div style={{ position: "absolute", left: "48%", bottom: 0 }}>
          <FloatingHeart color="#f4a93d" delay={0.6} />
        </div>
        <div style={{ position: "absolute", left: "8%", bottom: 0 }}>
          <FloatingHeart color="#1b6b3a" delay={5.5} />
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Arch-framed logo + slogan */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-8"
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
          <div className="mt-2">
            <CurvedSlogan />
          </div>
        </motion.div>

        <SectionHeading
          kicker="With warm regards"
          title="Come and enjoy the day with family & friends"
          subtitle="Step into a community celebration that turns a quiet Dhaka neighbourhood into a vibrant street carnival for one unforgettable day."
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative max-w-3xl mx-auto bg-card rounded-3xl border-2 border-[#ead9b6] shadow-xl px-8 py-10 md:px-14 md:py-14"
        >
          {/* Tiny ornamental mark at the top — anchors the card */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mb-5"
          >
            <span className="text-base tracking-[0.4em] text-muted-foreground font-semibold uppercase">
              ✦  ✦  ✦
            </span>
          </motion.div>

          <p className="font-[family-name:var(--font-bitter)] text-lg md:text-xl leading-relaxed text-foreground/90 text-center">
            Paara Utshob is more than a festival — it is a celebration of the
            spirit of <span style={{ color: "#d62828" }} className="font-semibold">kindness</span> and
            <span style={{ color: "#1b6b3a" }} className="font-semibold"> care</span> that
            lives in every neighbourhood. From the laughter of children chasing
            carnival games to the quiet warmth of the Kindness Corner, every
            moment of the day is designed to bring people closer together.
          </p>

          {/* Ornamental divider — heart between two graceful strokes */}
          <div className="flex items-center justify-center gap-3 my-7">
            <span className="block h-px w-16 bg-gradient-to-r from-transparent to-[#1b6b3a]/60" />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 200 }}
            >
              <motion.svg
                width="22"
                height="20"
                viewBox="0 0 22 20"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <path
                  d="M 11 18 L 2 9 Q 0 5 4 3 Q 8 3 11 7 Q 14 3 18 3 Q 22 5 20 9 Z"
                  fill="#d62828"
                />
              </motion.svg>
            </motion.div>
            <span className="block h-px w-16 bg-gradient-to-l from-transparent to-[#1b6b3a]/60" />
          </div>

          {/* Typewriter signature */}
          <TypewriterSignature />

          {/* Signature block */}
          <div className="mt-5 text-center">
            <p
              className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold"
              style={{ color: "#d62828" }}
            >
              Heroes for All
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* Typewriter effect for "Your presence will make our celebration even more meaningful." */
function TypewriterSignature() {
  const fullText = "Your presence will make our celebration even more meaningful.";
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    setTyped("");
    setDone(false);
    const interval = setInterval(() => {
      if (i >= fullText.length) {
        clearInterval(interval);
        setDone(true);
        return;
      }
      setTyped(fullText.slice(0, i + 1));
      i++;
    }, 38);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <p
      ref={ref}
      className="mt-6 font-[family-name:var(--font-caveat)] text-2xl md:text-3xl text-center text-foreground/80 min-h-[1.5em]"
    >
      {typed}
      <span
        className="caret transition-opacity duration-500"
        style={{ height: "1em", opacity: done ? 0 : 1 }}
      />
    </p>
  );
}
