"use client";

import { motion } from "motion/react";
import { buildWhatsAppLink, buildGeneralWhatsAppLink } from "@/lib/whatsapp";
import PlaceholderImage from "./PlaceholderImage";

const ease = [0.22, 1, 0.36, 1] as const;

export default function FinalCTA() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-umber py-28">
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.8, ease }}
        className="absolute inset-0"
      >
        <PlaceholderImage
          label="Cinematic closing photograph"
          caption="Replace with client portfolio image"
          tone="umber"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-umber/55" />
      </motion.div>

      <div className="container-editorial relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease }}
          className="mx-auto max-w-3xl font-display text-4xl leading-[1.1] text-ivory sm:text-5xl lg:text-6xl"
        >
          Your date.
          <br />
          Your people.
          <br />
          Your story.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="mx-auto mt-7 max-w-md font-sans text-[1rem] text-ivory/75"
        >
          Let&apos;s create something you&apos;ll want to look at for the rest
          of your life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ivory px-8 py-3.5 text-[0.72rem] font-medium tracking-widest2 text-charcoal transition-transform duration-300 hover:-translate-y-0.5"
          >
            CHECK YOUR DATE
          </a>
          <a
            href={buildGeneralWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-ivory/50 px-8 py-3.5 text-[0.72rem] font-medium tracking-widest2 text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory/10"
          >
            WHATSAPP US
          </a>
        </motion.div>
      </div>
    </section>
  );
}
