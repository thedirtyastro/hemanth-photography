"use client";

import { motion } from "motion/react";
import PlaceholderImage from "./PlaceholderImage";

const moments = [
  "A laugh between rituals.",
  "A parent's eyes during the ceremony.",
  "The nervous smile before walking down the aisle.",
  "The tiny moments nobody planned."
];

export default function RealMoments() {
  return (
    <section id="about" className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-5"
        >
          <h2 className="font-display text-3xl leading-tight text-charcoal sm:text-4xl">
            Real moments.
            <br />
            Not poses.
          </h2>

          <p className="mt-7 max-w-prose font-sans text-[1.02rem] leading-relaxed text-charcoal/75">
            We believe the best photographs aren&apos;t manufactured. They&apos;re
            discovered.
          </p>

          <ul className="mt-7 space-y-3 border-l border-gold/40 pl-5 font-display text-lg italic leading-relaxed text-charcoal/80">
            {moments.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <p className="mt-7 max-w-prose font-sans text-[1.02rem] leading-relaxed text-charcoal/75">
            Our job is to notice them.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="order-1 lg:order-2 lg:col-span-7"
        >
          <PlaceholderImage
            label="Candid ceremony moment"
            caption="Replace with client portfolio image"
            tone="beige"
            className="aspect-[4/5] w-full sm:aspect-[16/11]"
          />
        </motion.div>
      </div>
    </section>
  );
}
