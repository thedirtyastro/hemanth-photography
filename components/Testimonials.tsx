"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    quote:
      "Exceptional photography — every frame felt effortless, and he made our families completely comfortable on the day.",
    name: "Rakshitha Ravishankar",
    tag: "Sample quote from the brief — verify before publishing"
  },
  {
    quote:
      "Add a second verified review here, focused on how the team captured emotion and stayed unobtrusive through the rituals.",
    name: "Client name",
    tag: "Placeholder — replace with a verified review"
  },
  {
    quote:
      "Add a third verified review here, focused on professionalism and how clearly expectations were understood upfront.",
    name: "Client name",
    tag: "Placeholder — replace with a verified review"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 font-display text-3xl leading-tight text-charcoal sm:text-4xl"
        >
          What couples say
        </motion.h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name + i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="flex flex-col border-t border-charcoal/15 pt-6"
            >
              <div className="text-gold">★★★★★</div>
              <blockquote className="mt-4 flex-1 font-display text-xl italic leading-snug text-charcoal">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <div className="text-sm font-semibold text-charcoal">
                  — {t.name}
                </div>
                <div className="mt-1 text-[0.68rem] uppercase tracking-widest2 text-charcoal/40">
                  {t.tag}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#"
            className="text-[0.72rem] font-medium tracking-widest2 text-charcoal underline underline-offset-4"
          >
            READ ALL REVIEWS
          </a>
        </div>
      </div>
    </section>
  );
}
