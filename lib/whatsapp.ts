import { business } from "@/config/business";

/** Builds a wa.me deep link with a URL-encoded, context-specific message. */
export function buildWhatsAppLink(message: string, phoneE164: string = business.phoneE164): string {
  const digits = phoneE164.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelLink(phoneE164: string = business.phoneE164): string {
  return `tel:${phoneE164}`;
}

/** Single helper every WhatsApp CTA on the site should go through. */
export function useWhatsApp(message: string): string {
  return buildWhatsAppLink(message);
}
