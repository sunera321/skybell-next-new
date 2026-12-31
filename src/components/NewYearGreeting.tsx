"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Seasonal greeting: shown once per visitor, only until the end date below.
const YEAR = 2027;
const SHOW_UNTIL = new Date("2027-02-01T00:00:00+05:30"); // stops after 31 Jan 2027 (Sri Lanka time)
const STORAGE_KEY = `skybell-new-year-${YEAR}-seen`;

// Decorative sparkles in brand colours, at fixed positions (no hydration mismatch).
const sparkles = [
  { top: "12%", left: "10%", size: 10, color: "#f5a524", delay: 0 },
  { top: "22%", left: "84%", size: 14, color: "#54b648", delay: 0.4 },
  { top: "58%", left: "6%", size: 8, color: "#2a9fd8", delay: 0.8 },
  { top: "70%", left: "90%", size: 10, color: "#ed1c24", delay: 0.2 },
  { top: "8%", left: "58%", size: 7, color: "#ffffff", delay: 0.6 },
  { top: "40%", left: "94%", size: 6, color: "#f5a524", delay: 1 },
];

export default function NewYearGreeting() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (new Date() >= SHOW_UNTIL) return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // storage blocked: still show it, just won't remember
    }
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/70 p-5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ny-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl grad-navy px-7 pb-8 pt-10 text-center text-white shadow-2xl shadow-black/40 sm:px-10"
          >
            {/* soft glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(320px 180px at 50% 0%, rgba(245,165,36,.28), transparent 70%), radial-gradient(260px 160px at 100% 100%, rgba(84,182,72,.18), transparent 70%)",
              }}
            />
            {sparkles.map((s, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{ top: s.top, left: s.left, width: s.size, height: s.size, background: s.color }}
                animate={reduceMotion ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.7, 1.15, 0.7] }}
                transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity, delay: s.delay }}
              />
            ))}

            <button
              onClick={close}
              aria-label="Close greeting"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative">
              <Image
                src="/images/logo-light.png"
                alt="SkyBell (Pvt) Ltd"
                width={800}
                height={354}
                className="mx-auto h-14 w-auto"
              />

              <p className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                <Sparkles className="h-3.5 w-3.5" />
                Season&apos;s Greetings
              </p>

              <h2 id="ny-title" className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
                Happy New Year
                <span className="mt-1 block bg-gradient-to-r from-orange-500 via-[#f05a28] to-[#ed1c24] bg-clip-text text-6xl text-transparent sm:text-7xl">
                  {YEAR}
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-invert-muted sm:text-[0.95rem]">
                Thank you to all our clients and partners for your trust. The SkyBell team wishes you a year of
                growth, success and seamless connectivity.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/services"
                  onClick={close}
                  className="inline-flex items-center justify-center rounded-full border-2 border-transparent grad-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-transform hover:-translate-y-0.5"
                >
                  Explore Our Services
                </Link>
                <button
                  onClick={close}
                  className="rounded-full border-2 border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Continue to Site
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
