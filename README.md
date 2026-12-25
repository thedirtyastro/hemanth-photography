# Hemanth Photography — Website

A premium, conversion-focused wedding photography landing page for Hemanth
Photography (Bengaluru), built with Next.js 16 (App Router), TypeScript,
Tailwind CSS v4, and Motion.

## Getting started

```bash
git clone https://github.com/thedirtyastro/hemanth-photography.git
cd hemanth-photography
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
npx eslint .    # check the code
```

The build needs internet access, because it downloads fonts from Google.

Requires Node.js 20.9 or newer.

## Before you launch — required changes

The site is fully built and functional, but it ships with placeholder
content in a few places that must be replaced with real, verified
information before it goes live. Nothing below is invented — it's marked
so you don't accidentally publish it as real.

1. **WhatsApp number** — `lib/site-config.ts` → `whatsappNumber`. Currently
   a placeholder (`91XXXXXXXXXX`). Every "CHECK YOUR DATE" / "WHATSAPP US"
   button builds its link from this one value.
2. **Photography** — every image on the page is an elegant placeholder
   block (see `components/PlaceholderImage.tsx`), not a stock photo. Swap
   these for real portfolio images via `next/image` (the hero, the "Real
   Moments" split image, the four featured-story images, and the final CTA
   background are the highest-impact ones).
3. **Trust stats** — `lib/site-config.ts` → `trustStats` (10+ years, 4.9★,
   400+ ratings). These are placeholders in the same shape as your brief;
   replace with your actual, verifiable numbers.
4. **Testimonials** — `components/Testimonials.tsx`. The first quote is the
   sample line from your brief attributed to Rakshitha Ravishankar —
   confirm it's a real, verifiable review before publishing it as one. The
   other two are unattributed placeholders and need real reviews.
5. **Featured story names/locations** — `components/FeaturedStories.tsx`
   uses sample couple names (Ananya & Karthik, etc.) as demo content for
   the gallery layout. Replace with real weddings you've shot.
6. **Social links** — `lib/site-config.ts` → `instagramUrl`, `facebookUrl`,
   `youtubeUrl`, `linkedinUrl`.
7. **Domain / OG image** — `app/layout.tsx` has a placeholder `siteUrl` and
   references `/og-cover.jpg`, which doesn't exist yet. Update the URL and
   add a real 1200×630 share image to `public/`.

## Project structure

```
app/
  layout.tsx       Fonts, metadata, JSON-LD (LocalBusiness, Photographer,
                    BreadcrumbList, FAQPage)
  page.tsx          Assembles every section in order
  globals.css       Tailwind v4 theme tokens (colors, tracking) + base styles
components/
  Navigation.tsx        Sticky nav, scroll-aware background, mobile menu
  Hero.tsx              Full-viewport hero, staggered entrance animation
  TrustStrip.tsx        4-stat strip
  RealMoments.tsx       "Real moments. Not poses." editorial split
  FeaturedStories.tsx   Asymmetric gallery, hover reveal
  Experience.tsx        4-pillar "Hemanth Experience" section
  Services.tsx          Editorial services list
  Testimonials.tsx      Review cards
  Packages.tsx          Pricing
  HowItWorks.tsx         4-step process
  FAQ.tsx                Accordion (also feeds the FAQPage schema)
  FinalCTA.tsx           Closing full-screen CTA
  Footer.tsx
  MobileStickyCTA.tsx   Bottom sticky bar, mobile only
  PlaceholderImage.tsx  Stand-in for every photograph on the page
lib/
  site-config.ts    Business details in one place (see checklist above)
  whatsapp.ts       Builds the pre-filled wa.me links
```

## Notes on decisions made

- **Fonts**: Fraunces (serif display) + Manrope (sans body), loaded via
  `next/font/google` — self-hosted at build time, no runtime request to
  Google. Requires network access during `next build`/`next dev` to fetch
  the font files once.
- **Motion**: uses the `motion` package (the current name for what used to
  be Framer Motion), imported as `motion/react`.
- **Tailwind v4**: theme tokens (colors, letter-spacing) are defined
  directly in `app/globals.css` via `@theme` — there's no
  `tailwind.config.js`, which is expected in v4.
- **WhatsApp CTA**: `lib/whatsapp.ts` builds `https://wa.me/<number>?text=...`
  links. This opens WhatsApp (app or web) with the message pre-filled; it
  doesn't send anything automatically, so it works with no backend.
