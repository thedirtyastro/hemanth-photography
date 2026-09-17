"use client";

import { motion } from "motion/react";
import { buildWhatsAppLink, buildGeneralWhatsAppLink } from "@/lib/whatsapp";

export default function MobileStickyCTA() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 3.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-charcoal/10 bg-ivory/95 backdrop-blur-sm sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 border-r border-charcoal/10 py-4 text-center text-[0.7rem] font-medium tracking-widest2 text-charcoal"
      >
        CHECK YOUR DATE
      </a>
      <a
        href={buildGeneralWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-4 text-center text-[0.7rem] font-medium tracking-widest2 text-gold"
      >
        WHATSAPP
      </a>
    </motion.div>
  );
}
