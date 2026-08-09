import { swiftHaulConfig } from "./config";

/**
 * Builds a wa.me deep link, optionally pre-filled with a message.
 * Centralized so the WhatsApp number only needs to change in one place.
 */
export function buildWhatsAppUrl(message?: string): string {
  const number = swiftHaulConfig.contact.whatsapp;
  const base = `https://wa.me/${number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function bookingWhatsAppMessage(bookingRef?: string): string {
  if (bookingRef) {
    return `Hi SwiftHaul! I just submitted a booking request (ref: ${bookingRef}). I'd like to confirm the details.`;
  }
  return "Hi SwiftHaul! I'd like to ask about a luggage delivery.";
}
