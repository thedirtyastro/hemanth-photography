"use client";

import { motion } from "motion/react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const packages = [
  {
    price: "₹25,000",
    name: "Wedding Photography",
    unit: "per day"
  },
  {
    price: "₹36,000",
    name: "Photography + Film",
    unit: "per day"
  }
];

export default function Packages() {
  return (
    <section id="packages" className="bg-umber py-24 text-ivory sm:py-32">
      <div className="container-editorial">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 font-display text-3xl leading-tight sm:text-4xl"
        >
          Packages
        </motion.h2>

        <div className="grid grid-cols-1 divide-y divide-ivory/15 border-y border-ivory/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="flex flex-col gap-2 px-2 py-10 sm:px-10"
            >
              <span className="font-display text-4xl sm:text-5xl">
                {pkg.price}
              </span>
              <span className="mt-2 text-base text-ivory/85">{pkg.name}</span>
              <span className="text-[0.68rem] uppercase tracking-widest2 text-ivory/45">
                {pkg.unit}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 max-w-md font-display text-lg italic text-ivory/70">
          Custom packages available for multi-day and destination weddings.
        </p>

        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block bg-ivory px-7 py-3.5 text-[0.72rem] font-medium tracking-widest2 text-charcoal transition-transform duration-300 hover:-translate-y-0.5"
        >
          CHECK YOUR DATE
        </a>
      </div>
    </section>
  );
}
