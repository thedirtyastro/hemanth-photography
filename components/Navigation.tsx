"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const navLinks = [
  { label: "Weddings", href: "#stories" },
  { label: "Pre-Weddings", href: "#experience" },
  { label: "Films", href: "#services" },
  { label: "About", href: "#about" }
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "bg-ivory/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(42,39,35,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="container-editorial flex items-center justify-between py-5">
        <a
          href="#top"
          className={`font-display leading-[0.95] transition-colors duration-500 ${
            scrolled ? "text-charcoal" : "text-ivory"
          }`}
        >
          <span className="block text-lg tracking-[0.08em]">HEMANTH</span>
          <span className="block text-[0.62rem] tracking-widest2 opacity-70">
            PHOTOGRAPHY
          </span>
        </a>

        <nav
          className={`hidden items-center gap-9 text-[0.8rem] tracking-wide md:flex ${
            scrolled ? "text-charcoal" : "text-ivory"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 opacity-90 transition-opacity hover:opacity-100 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden shrink-0 border px-5 py-2.5 text-[0.72rem] font-medium tracking-widest2 transition-all duration-300 md:inline-block ${
            scrolled
              ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory"
              : "border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal"
          }`}
        >
          CHECK YOUR DATE
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className={`flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden ${
            scrolled ? "text-charcoal" : "text-ivory"
          }`}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            className="h-px w-6 bg-current"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            className="h-px w-6 bg-current"
          />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-ivory md:hidden"
          >
            <nav className="container-editorial flex flex-col gap-5 pb-8 pt-2 text-charcoal">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-charcoal/10 pb-4 text-sm tracking-wide"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-1 border border-charcoal px-5 py-3 text-center text-[0.72rem] font-medium tracking-widest2"
              >
                CHECK YOUR DATE
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
