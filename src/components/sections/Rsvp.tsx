"use client";

import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading, BuntingBanner } from "@/components/decorations";
import { Phone, QrCode, CalendarCheck, ExternalLink } from "lucide-react";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

const QR_TARGET_URL = "https://eventa.live/events/paara-utshob-2026";

export default function RsvpSection() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1");
  const [note, setNote] = useState("");
  const [confetti, setConfetti] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please tell us your name so we can welcome you");
      return;
    }
    toast.success(`Thank you ${name}! Heroes for All will be in touch.`);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3500);
    setName("");
    setGuests("1");
    setNote("");
  };

  return (
    <section className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-[#fbe9c4]/40 via-[#fdf8ee] to-[#fbe9c4]/60 paper-grain overflow-hidden">
      {/* Confetti burst on submit */}
      <AnimatePresence>
        {confetti && <Confetti />}
      </AnimatePresence>

      <div className="absolute top-0 left-0 right-0 opacity-40">
        <BuntingBanner />
      </div>

      <SectionHeading
        kicker="Let us know you're coming"
        title="RSVP for Paara Utshob"
        subtitle="Drop your name below or simply call us — we'd love to count you among our guests on 4 December 2026."
      />

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-3 bg-card rounded-3xl border-2 border-[#ead9b6] shadow-xl p-8 md:p-10 relative"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <FloatingInput
              label="Your name"
              value={name}
              onChange={setName}
              placeholder="e.g. Rahima Akter"
              type="text"
            />

            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-2">
                Number of guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#ead9b6] bg-background focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-bitter)]"
              >
                {["1", "2", "3", "4", "5", "6", "7+"].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-2">
                Note for the organisers (optional)
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="e.g. We'd love to bring the kids, or we have a question about parking."
                className="w-full px-4 py-3 rounded-xl border-2 border-[#ead9b6] bg-background focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-bitter)] resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-md hover:shadow-xl transition-all overflow-hidden"
            >
              <motion.span
                className="absolute inset-0 rounded-full bg-[#f4a93d]"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.6, opacity: 0.4 }}
                transition={{ duration: 0.6 }}
              />
              <CalendarCheck className="w-4 h-4 relative" />
              <span className="relative">Send my RSVP</span>
            </motion.button>

            <p className="text-xs text-muted-foreground text-center mt-1">
              Your information is shared only with Heroes for All and used solely for festival coordination.
            </p>
          </form>
        </motion.div>

        {/* Quick contact + QR */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-2 flex flex-col gap-6"
        >
          <motion.a
            href="tel:01320-760644"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative bg-gradient-to-br from-primary to-[#0e4223] text-primary-foreground rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-shadow flex flex-col overflow-hidden"
          >
            {/* Shine sweep */}
            <motion.span
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            <p className="relative text-xs uppercase tracking-[0.2em] opacity-80 mb-2">Call to RSVP</p>
            <div className="relative flex items-center gap-3">
              <motion.div
                className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Phone className="w-6 h-6" />
              </motion.div>
              <div>
                <p className="font-[family-name:var(--font-playfair)] font-bold text-2xl md:text-3xl tracking-wide">
                  01320-760644
                </p>
                <p className="text-xs opacity-80 mt-1">Mon–Sat · 10:00 AM – 6:00 PM</p>
              </div>
            </div>
          </motion.a>

          {/* QR card — real scannable QR code with glow pulse */}
          <motion.a
            href={QR_TARGET_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group bg-card rounded-3xl border-2 border-[#ead9b6] shadow-xl hover:shadow-2xl transition-all p-6 flex-1 flex flex-col items-center justify-center text-center hover:border-primary/60 relative overflow-hidden"
            aria-label="Scan QR code to open the Paara Utshob event page"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold mb-3">
              Scan For Registration
            </p>
            <div className="w-44 h-44 rounded-2xl bg-white p-3 shadow-inner border-2 border-primary/30 group-hover:border-primary/60 transition-colors glow-pulse">
              <QRCodeSVG
                value={QR_TARGET_URL}
                size={160}
                level="M"
                bgColor="#ffffff"
                fgColor="#1b6b3a"
                marginSize={0}
              />
            </div>
            <p className="mt-3 font-[family-name:var(--font-caveat)] text-xl text-foreground/80">
              Scan with your phone camera
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-primary font-semibold group-hover:underline">
              <ExternalLink className="w-3 h-3" />
              Or tap to open the event registration page
            </p>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

/* Floating label input */
function FloatingInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  return (
    <div className="relative">
      <motion.label
        htmlFor={label.replace(/\s/g, "-").toLowerCase()}
        className="absolute left-4 origin-left pointer-events-none font-[family-name:var(--font-bitter)] text-base"
        style={{ top: focused || hasValue ? 6 : 16 }}
        animate={{
          y: focused || hasValue ? 0 : 6,
          scale: focused || hasValue ? 0.75 : 1,
          color: focused ? "#1b6b3a" : "#7a6249",
        }}
        transition={{ duration: 0.18 }}
      >
        {label}
      </motion.label>
      <input
        id={label.replace(/\s/g, "-").toLowerCase()}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={focused ? placeholder : ""}
        className="w-full px-4 pt-6 pb-2 rounded-xl border-2 border-[#ead9b6] bg-background focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-bitter)]"
      />
    </div>
  );
}

/* Confetti burst — appears briefly when RSVP submitted */
function Confetti() {
  const colors = ["#d62828", "#f4a93d", "#1b6b3a", "#2a7de1", "#8e44ad"];
  return (
    <motion.div
      className="fixed inset-0 z-[100] pointer-events-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {Array.from({ length: 60 }).map((_, i) => {
        const angle = (i / 60) * Math.PI * 2;
        const dist = 200 + (i % 5) * 60;
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist;
        const color = colors[i % colors.length];
        return (
          <motion.div
            key={i}
            className="confetti-piece"
            style={{
              background: color,
              left: "50%",
              top: "50%",
              borderRadius: i % 2 ? "50%" : "2px",
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              x,
              y,
              opacity: 0,
              scale: 0.5,
              rotate: Math.random() * 720,
            }}
            transition={{ duration: 2.5, ease: "easeOut", delay: 0.05 * (i % 5) }}
          />
        );
      })}
    </motion.div>
  );
}
