import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const siteUrl = "https://www.hemanthphotography.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hemanth Photography | Wedding Photographer in Bengaluru",
  description:
    "Hemanth Photography creates candid wedding photography, cinematic wedding films and pre-wedding stories in Bengaluru and across India.",
  keywords: [
    "Bengaluru wedding photographer",
    "wedding photography Bangalore",
    "candid wedding photographer Bangalore",
    "pre wedding photographer Bangalore",
    "wedding photography Karnataka"
  ],
  openGraph: {
    title: "Hemanth Photography | Wedding Photographer in Bengaluru",
    description:
      "Candid wedding photography and cinematic films crafted around the moments that matter. Bengaluru & destination weddings.",
    url: siteUrl,
    siteName: "Hemanth Photography",
    locale: "en_IN",
    type: "website"
  }
};

const faqEntries = [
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

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}#business`,
    name: siteConfig.brandName,
    image: `${siteUrl}/og-cover.jpg`,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN"
    },
    areaServed: ["Bengaluru", "Karnataka", "India"],
    url: siteUrl
  },
  {
    "@context": "https://schema.org",
    "@type": "Photographer",
    "@id": `${siteUrl}#photographer`,
    name: siteConfig.brandName,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntries.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.a
      }
    }))
  }
];

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
