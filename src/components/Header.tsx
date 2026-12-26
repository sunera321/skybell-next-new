"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, site } from "@/lib/data";
import clsx from "clsx";

export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isSolid = solid || scrolled || open;

  return (
    <>
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-[60] transition-all duration-300",
        isSolid ? "bg-navy-900/95 backdrop-blur-md py-3 shadow-lg shadow-black/20" : "py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="SkyBell (Pvt) Ltd logo" width={42} height={42} priority className="h-10 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-xl font-extrabold text-white">
              Sky<span className="text-orange-500">Bell</span>
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-invert-muted">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active ? "bg-white/15 text-white" : "text-invert hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.phoneHref} className="flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-orange-500">
              <Phone className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">{site.phone}</span>
              <span className="block text-[11px] text-invert-muted">Call or WhatsApp us</span>
            </span>
          </a>
          <Link
            href="/contact"
            className="rounded-full grad-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-transform hover:-translate-y-0.5"
          >
            Get a Quote
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/60 lg:hidden"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-50 h-full w-[82vw] max-w-sm bg-navy-900 px-8 pb-8 pt-28 shadow-2xl lg:hidden"
            >
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        "rounded-xl px-4 py-3 text-base font-medium",
                        active ? "bg-white/15 text-white" : "text-invert hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-8 border-t border-white/10 pt-6">
                <a href={site.phoneHref} className="flex items-center gap-3 text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-orange-500">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{site.phone}</span>
                    <span className="block text-xs text-invert-muted">Call or WhatsApp us</span>
                  </span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-5 block rounded-full grad-brand px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
