"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/decorations";

export default function PartnersSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fdf8ee] via-[#fbe9c4]/30 to-[#fdf8ee] paper-grain overflow-hidden">
      <SectionHeading
        kicker="Brought to you by"
        title="Heroes for All, Warriors of Change"
        subtitle="Paara Utshob is a community effort — possible only because of these partners who share the spirit of kindness & care."
      />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <PartnerCard
          label="Organised by"
          logo={
            <Image
              src="/partners/heroes-for-all.png"
              alt="Heroes for All — Warriors of Change"
              width={139}
              height={66}
              unoptimized
              className="h-[82px] w-[174px] object-contain"
            />
          }
          description={`Heroes for All is a community-led movement of "Warriors of Change" — volunteers, educators, and citizens working to change the country through kindness, one para at a time.`}
          index={0}
        />
        <PartnerCard
          label="In collaboration with"
          logo={
            <Image
              src="/partners/baridhara-society.svg"
              alt="Baridhara Society"
              width={120}
              height={162}
              unoptimized
              className="h-[98px] w-[104px] object-contain"
            />
          }
          description="Baridhara Society hosts the festival on its tree-lined avenues and supports every logistical detail, from road closures to guest comfort."
          index={1}
        />
        <PartnerCard
          label="In association with"
          logo={
            <Image
              src="/partners/dncc.png"
              alt="Dhaka North City Corporation"
              width={78}
              height={78}
              unoptimized
              className="h-[90px] w-[90px] object-contain"
            />
          }
          description="Dhaka North City Corporation supports the festival's permits, sanitation, and public safety — keeping the streets safe and clean for every guest."
          index={2}
        />
      </div>

      {/* Tagline with shimmer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-14 text-center"
      >
        <p className="font-[family-name:var(--font-caveat)] text-3xl md:text-4xl font-bold text-foreground">
          Together, we are{" "}
          <span style={{ color: "#d62828" }} className="font-bold">
            changing country
          </span>{" "}
          through{" "}
          <span style={{ color: "#1b6b3a" }} className="font-bold">
            communities
          </span>
          .
        </p>
      </motion.div>
    </section>
  );
}

function PartnerCard({
  label,
  logo,
  description,
  index,
}: {
  label: string;
  logo: React.ReactNode;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -20 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.12, type: "spring", stiffness: 70 }}
      whileHover={{ y: -8, scale: 1.03, rotateZ: 1 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="group relative bg-card rounded-3xl border-2 border-[#ead9b6] shadow-lg hover:shadow-2xl transition-shadow p-8 flex flex-col items-center text-center overflow-hidden"
    >
      {/* Shine sweep on hover */}
      <motion.span
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
        initial={{ x: "-150%" }}
        whileHover={{ x: "150%" }}
        transition={{ duration: 0.8 }}
      />
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.12 + 0.2 }}
        className="relative text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold mb-4"
      >
        {label}
      </motion.p>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.12 + 0.3, type: "spring", stiffness: 100 }}
        whileHover={{ scale: 1.08, rotate: index % 2 ? 2 : -2 }}
        className="relative"
      >
        {logo}
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.12 + 0.5, duration: 0.6 }}
        className="relative mt-4 text-muted-foreground text-sm leading-relaxed"
      >
        {description}
      </motion.p>
    </motion.div>
  );
}
