"use client";

import { motion } from "motion/react";
import PlaceholderImage from "./PlaceholderImage";

const stories = [
  {
    category: "WEDDINGS",
    names: "Ananya & Karthik",
    location: "Bengaluru",
    span: "lg:col-span-7 lg:row-span-2",
    aspect: "aspect-[4/5] lg:aspect-auto lg:h-full"
  },
  {
    category: "PRE-WEDDINGS",
    names: "Meera & Arjun",
    location: "Coorg",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] lg:aspect-[5/4]"
  },
  {
    category: "ENGAGEMENTS",
    names: "Divya & Rohan",
    location: "Bengaluru",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] lg:aspect-[5/4]"
  },
  {
    category: "CINEMATIC FILMS",
    names: "Sneha & Vikram",
    location: "Chikmagalur",
    span: "lg:col-span-7",
    aspect: "aspect-[4/5] lg:aspect-[16/9]"
  }
];

export default function FeaturedStories() {
  return (
    <section id="stories" className="bg-paper py-24 sm:py-32">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <h2 className="font-display text-3xl leading-tight text-charcoal sm:text-4xl">
            Stories worth
            <br />
            remembering.
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-charcoal/60">
            A small selection of weddings, engagements and films from across
            Karnataka and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-6">
          {stories.map((story, i) => (
            <motion.a
              href="#"
              key={story.names}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className={`group relative block overflow-hidden ${story.span}`}
            >
              <div className={`relative w-full overflow-hidden ${story.aspect}`}>
                <div className="h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                  <PlaceholderImage
                    label={story.names}
                    caption="Sample story — replace with real portfolio work"
                    tone="charcoal"
                    className="h-full w-full"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-umber/70 via-umber/0 to-umber/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[0.68rem] tracking-widest2 text-ivory/70">
                    {story.category}
                  </span>
                  <p className="mt-2 font-display text-xl text-ivory">
                    {story.names}
                  </p>
                  <p className="text-xs text-ivory/60">{story.location}</p>
                  <span className="mt-3 inline-block text-[0.7rem] tracking-widest2 text-ivory underline underline-offset-4">
                    View Story
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
