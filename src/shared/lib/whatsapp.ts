import { sendGAEvent } from "@next/third-parties/google";

export const WHATSAPP_URL =
  "https://wa.me/996555203101?text=Hi%20Indie%20Kyrgyz%20Travel";

/** Prefilled message that names the tour, so we know what the guest is asking about. */
export function whatsappUrlForTour(tourName: string) {
  const text = `Hi Indie Kyrgyz Travel, I'm interested in the ${tourName} tour`;
  return `https://wa.me/996555203101?text=${encodeURIComponent(text)}`;
}

export const trackWhatsAppClick = () => sendGAEvent("event", "whatsapp_click");
