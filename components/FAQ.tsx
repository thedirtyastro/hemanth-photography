"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    q: "Are you available outside Bengaluru?",
    a: "Yes — we regularly shoot weddings across Karnataka and throughout India."
  },
  {
    q: "Do you travel for destination weddings?",
    a: "Yes, destination weddings are a core part of what we do. Travel and stay are arranged as part of your package."
  },
  {
    q: "What photography styles do you offer?",
    a: "Primarily candid, documentary-style coverage, alongside traditional posed portraits for family and rituals."
  },
  {
    q: "Do you provide wedding films?",
    a: "Yes — cinematic wedding films can be booked alongside photography or as a standalone service."
  },
  {
    q: "How early should we book?",
    a: "We recommend enquiring 4–6 months ahead for wedding season dates, though we're happy to check availability any time."
  },
  {
    q: "How much does wedding photography cost?",
    a: "Packages start from ₹25,000 per day for photography, and ₹36,000 per day for photography with film. Destination and multi-day weddings are quoted separately."
  },
  {
    q: "How long does delivery take?",
    a: "Edited photographs and films are delivered within a few weeks of your wedding date; exact timelines are shared at booking."
  },
  {
    q: "Can we customise the package?",
    a: "Absolutely — every package can be adjusted for coverage hours, additional days, and deliverables."
  }
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
      className="border-b border-charcoal/15"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="font-display text-lg text-charcoal sm:text-xl">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 text-2xl font-light text-gold"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-prose pb-6 text-sm leading-relaxed text-charcoal/65">
              {a}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="container-editorial">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 font-display text-3xl leading-tight text-charcoal sm:text-4xl"
        >
          Frequently asked
        </motion.h2>

        <div className="border-t border-charcoal/15">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
