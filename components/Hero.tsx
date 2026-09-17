"use client";

import { motion } from "motion/react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import PlaceholderImage from "./PlaceholderImage";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-umber">
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
        className="absolute inset-0"
      >
        <PlaceholderImage
          label="Hero wedding photograph"
          caption="Replace with client portfolio image"
          tone="umber"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-umber via-umber/25 to-umber/10" />
      </motion.div>

      <div className="container-editorial relative z-10 pb-20 pt-40 sm:pb-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.6 }}
            className="mb-6 text-[0.72rem] tracking-widest2 text-ivory/70"
          >
            BENGALURU · KARNATAKA · INDIA
          </motion.p>

          <h1 className="font-display text-[2.6rem] leading-[1.05] text-ivory sm:text-[3.6rem] lg:text-[4.4rem]">
            {["Your wedding.", "Your story.", "Beautifully remembered."].map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 1.8 + i * 0.18 }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 2.5 }}
            className="mt-7 max-w-md font-sans text-[0.98rem] leading-relaxed text-ivory/80"
          >
            Candid wedding photography and cinematic films crafted around the
            moments that matter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 2.75 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ivory px-7 py-3.5 text-[0.72rem] font-medium tracking-widest2 text-charcoal transition-transform duration-300 hover:-translate-y-0.5"
            >
              CHECK YOUR DATE
            </a>
            <a
              href="#stories"
              className="border border-ivory/50 px-7 py-3.5 text-[0.72rem] font-medium tracking-widest2 text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory/10"
            >
              VIEW WEDDINGS
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-px bg-ivory/50"
        />
      </motion.div>
    </section>
  );
}
