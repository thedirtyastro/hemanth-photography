"use client";

import { motion } from "motion/react";

const pillars = [
  {
    number: "01",
    title: "Candid",
    copy: "Real emotions without forced poses."
  },
  {
    number: "02",
    title: "Cinematic",
    copy: "Wedding films crafted like your own love story."
  },
  {
    number: "03",
    title: "Timeless",
    copy: "Images designed to still feel beautiful decades later."
  },
  {
    number: "04",
    title: "Personal",
    copy: "Your story, your culture, your way."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 font-display text-3xl leading-tight text-charcoal sm:text-4xl"
        >
          The Hemanth Experience
        </motion.h2>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="border-t border-charcoal/15 pt-6"
            >
              <span className="font-display text-sm text-gold">
                {pillar.number}
              </span>
              <h3 className="mt-4 font-display text-2xl text-charcoal">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                {pillar.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
