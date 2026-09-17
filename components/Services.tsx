"use client";

import { motion } from "motion/react";

const services = [
  {
    title: "Wedding Photography",
    copy: "Capture every ritual, emotion and celebration."
  },
  {
    title: "Wedding Films",
    copy: "Cinematic films that bring the day back to life."
  },
  {
    title: "Pre-Wedding",
    copy: "Natural, romantic and personality-driven couple sessions."
  },
  {
    title: "Engagements",
    copy: "The beginning of your story, beautifully documented."
  },
  {
    title: "Maternity & Celebrations",
    copy: "Photographs for all the chapters worth remembering."
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-paper py-24 sm:py-32">
      <div className="container-editorial">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 font-display text-3xl leading-tight text-charcoal sm:text-4xl"
        >
          Services
        </motion.h2>

        <div className="border-t border-charcoal/15">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="flex flex-col gap-2 border-b border-charcoal/15 py-7 sm:flex-row sm:items-baseline sm:gap-10"
            >
              <h3 className="w-full shrink-0 font-display text-xl text-charcoal sm:w-72 sm:text-2xl">
                {service.title}
              </h3>
              <p className="max-w-prose text-[0.95rem] leading-relaxed text-charcoal/65">
                {service.copy}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#packages"
            className="inline-block border border-charcoal px-7 py-3.5 text-[0.72rem] font-medium tracking-widest2 text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-ivory"
          >
            EXPLORE SERVICES
          </a>
        </div>
      </div>
    </section>
  );
}
