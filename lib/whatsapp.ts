import { siteConfig } from "./site-config";

/**
 * Builds a wa.me deep link that opens WhatsApp with a pre-filled enquiry
 * message. Falls back to a generic enquiry when no date/venue are supplied.
 */
export function buildWhatsAppLink(params?: { date?: string; venue?: string }) {
  const date = params?.date?.trim() || "____";
  const venue = params?.venue?.trim() || "____";

  const message = `Hi Hemanth Photography, I'm interested in your wedding photography. My wedding date is ${date} and venue is ${venue}.`;

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function buildGeneralWhatsAppLink() {
  const message = "Hi Hemanth Photography, I'd like to know more about your wedding photography services.";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
