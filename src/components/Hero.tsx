"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Headset, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import VideoBackground from "./VideoBackground";
import { Button } from "./ui";
import { site } from "@/lib/data";
import { useEffect, useState } from "react";

// Big New Year greeting shows in the hero until this date.
// Note: the home page is pre-built, so the switch back happens on the next deploy after this date.
const GREETING_UNTIL = new Date("2027-02-01T00:00:00+05:30");
const showGreeting = new Date() < GREETING_UNTIL;

const headline = "Empowering Your Business With Innovative Tech Solutions";

const badges = [
  { icon: Headset, title: "24/7 Support", desc: "Round-the-clock service, anytime you need it" },
  { icon: ShieldCheck, title: "Professional Delivery", desc: "Design → Implementation → Support" },
  { icon: Wallet, title: "Affordable Pricing", desc: "Scalable solutions built for SMEs" },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "connection" in navigator) {
      const conn = (navigator as any).connection;
      if (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
        setIsSlowConnection(true);
      }
    }
  }, []);

  // Disable animations for accessibility or slow connections
  const disableAnimations = shouldReduceMotion || isSlowConnection;
  
  const words = headline.split(" ");

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-950 text-white">
      <VideoBackground
        src="/video/hero-network.mp4"
        poster="/video/hero-network-poster.jpg"
        overlayClassName="absolute inset-0"
        className=""
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,15,34,.78) 0%, rgba(6,15,34,.55) 40%, rgba(6,15,34,.94) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-24 pt-32 sm:pt-40 lg:grid-cols-[minmax(0,1fr)_auto]">
        {showGreeting && <NewYearBlock disableAnimations={disableAnimations} />}
        <div className="lg:order-first">
        <motion.span
          initial={disableAnimations ? false : { opacity: 0, y: 16 }}
          animate={disableAnimations ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em]"
        >
          ⚡ Infrastructure Solutions Partner
        </motion.span>

        <h1 className="max-w-3xl text-balance font-heading text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={disableAnimations ? false : { opacity: 0, y: 30 }}
              animate={disableAnimations ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mr-3 inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={disableAnimations ? false : { opacity: 0, y: 16 }}
          animate={disableAnimations ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-6 max-w-xl text-lg text-invert-muted"
        >
          SkyBell is Sri Lanka&apos;s trusted technology partner — delivering secure connectivity, smart security,
          custom software and AI-powered solutions for SMEs, hospitality and commercial clients across the island.
        </motion.p>

        <motion.div
          initial={disableAnimations ? false : { opacity: 0, y: 16 }}
          animate={disableAnimations ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mb-16 mt-9 flex flex-wrap gap-4"
        >
          <Button href={site.whatsapp} external icon="MessageCircle" iconPosition="left">
            Get a Free Quote
          </Button>
          <Button href="/services" variant="outline-light" icon="ArrowRight">
            Explore Our Services
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-wrap gap-3.5"
        >
          {badges.map((b) => (
            <div
              key={b.title}
              className="flex min-w-[220px] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm"
            >
              <b.icon className="h-5 w-5 shrink-0 text-orange-500" />
              <span>
                <span className="block text-sm font-semibold text-white">{b.title}</span>
                <span className="block text-xs text-invert-muted">{b.desc}</span>
              </span>
            </div>
          ))}
        </motion.div>
        </div>
      </div>

      <motion.span
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-invert-muted"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.span>
    </section>
  );
}

// Brand-colour sparkles at fixed positions around the year.
const sparkles = [
  { top: "4%", left: "8%", size: 10, color: "#f5a524", delay: 0 },
  { top: "-6%", left: "84%", size: 14, color: "#54b648", delay: 0.5 },
  { top: "62%", left: "2%", size: 8, color: "#2a9fd8", delay: 0.9 },
  { top: "78%", left: "88%", size: 11, color: "#ed1c24", delay: 0.3 },
  { top: "36%", left: "98%", size: 6, color: "#ffffff", delay: 1.2 },
  { top: "-2%", left: "60%", size: 7, color: "#ffffff", delay: 0.7 },
];

function NewYearBlock({ disableAnimations }: { disableAnimations: boolean }) {
  return (
    <motion.div
      initial={disableAnimations ? false : { opacity: 0, scale: 0.92 }}
      animate={disableAnimations ? false : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center lg:text-right"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(245,165,36,.35), rgba(237,28,36,.12), transparent)" }}
      />
      {sparkles.map((sp, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{ top: sp.top, left: sp.left, width: sp.size, height: sp.size, background: sp.color }}
          animate={disableAnimations ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.6, 1.2, 0.6] }}
          transition={disableAnimations ? undefined : { duration: 2.4, repeat: Infinity, delay: sp.delay }}
        />
      ))}

      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange-500 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Season&apos;s Greetings
        </p>
        <p className="mt-4 font-heading text-4xl font-extrabold leading-none sm:text-5xl lg:text-6xl">
          Happy New Year
        </p>
        <p className="bg-gradient-to-r from-orange-500 via-[#f05a28] to-[#ed1c24] bg-clip-text font-heading text-[6.5rem] font-extrabold leading-[0.95] text-transparent drop-shadow-[0_8px_30px_rgba(240,90,40,.35)] sm:text-[9rem] lg:text-[11rem]">
          2027
        </p>
        <p className="mx-auto mt-3 max-w-xs text-sm text-invert-muted sm:text-base lg:mr-0">
          Thank you for your trust — wishing you a year of growth, success &amp; seamless connectivity.
        </p>
      </div>
    </motion.div>
  );
}
