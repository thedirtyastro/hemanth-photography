// Central place for business details that will change per deployment.
// Replace the placeholder values with Hemanth Photography's verified details
// before going live — see README.md for the full checklist.

export const siteConfig = {
  brandName: "Hemanth Photography",
  location: "Bengaluru, Karnataka",
  // TODO: replace with the real WhatsApp business number, digits only, with country code (e.g. "9198XXXXXXXX")
  whatsappNumber: "91XXXXXXXXXX",
  instagramUrl: "https://instagram.com/",
  facebookUrl: "https://facebook.com/",
  youtubeUrl: "https://youtube.com/",
  linkedinUrl: "https://linkedin.com/",
  // TODO: verified figures only — replace before launch, do not invent numbers
  trustStats: [
    { value: "10+", label: "Years of experience" },
    { value: "4.9★", label: "Local rating" },
    { value: "400+", label: "Client ratings" },
    { value: "Bengaluru", label: "+ destinations" }
  ]
};

export type SiteConfig = typeof siteConfig;
