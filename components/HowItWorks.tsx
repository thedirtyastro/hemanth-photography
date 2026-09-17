"use client";

import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Check Your Date",
    copy: "Tell us your wedding date, venue and what you're looking for."
  },
  {
    number: "02",
    title: "Let's Talk",
    copy: "We'll understand your wedding and recommend the right coverage."
  },
  {
    number: "03",
    title: "We Tell Your Story",
    copy: "Our team captures the emotions, rituals and unexpected moments."
  },
  {
    number: "04",
    title: "Relive It",
    copy: "Receive beautifully edited photographs and films you can return to for years."
  }
];

export default function HowItWorks() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 font-display text-3xl leading-tight text-charcoal sm:text-4xl"
        >
          How it works
        </motion.h2>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="relative border-l border-charcoal/15 pl-6"
            >
              <span className="font-display text-sm text-gold">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-xl text-charcoal">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                {step.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
