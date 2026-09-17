import { siteConfig } from "@/lib/site-config";
import { buildGeneralWhatsAppLink } from "@/lib/whatsapp";

const serviceLinks = [
  "Wedding Photography",
  "Wedding Films",
  "Pre-Weddings",
  "Engagements",
  "Maternity"
];

const socialLinks = [
  { label: "Instagram", href: siteConfig.instagramUrl },
  { label: "Facebook", href: siteConfig.facebookUrl },
  { label: "YouTube", href: siteConfig.youtubeUrl },
  { label: "LinkedIn", href: siteConfig.linkedinUrl }
];

export default function Footer() {
  return (
    <footer className="bg-charcoal pb-28 pt-20 text-ivory/80 sm:pb-20">
      <div className="container-editorial grid grid-cols-1 gap-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl text-ivory">
            {siteConfig.brandName}
          </p>
          <p className="mt-2 text-sm text-ivory/50">{siteConfig.location} · India</p>

          <a
            href={buildGeneralWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block border border-ivory/30 px-5 py-2.5 text-[0.7rem] font-medium tracking-widest2 transition-colors duration-300 hover:border-ivory hover:bg-ivory/10"
          >
            WHATSAPP US
          </a>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-widest2 text-ivory/40">
            Services
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceLinks.map((link) => (
              <li key={link}>
                <a href="#services" className="hover:text-ivory">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-widest2 text-ivory/40">
            Follow
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-editorial mt-16 border-t border-ivory/10 pt-8 text-[0.7rem] text-ivory/35">
        © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
      </div>
    </footer>
  );
}
