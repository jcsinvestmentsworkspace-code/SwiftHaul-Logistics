"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, bookingWhatsAppMessage } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(bookingWhatsAppMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SwiftHaul on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-110 active:scale-95 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <MessageCircle size={26} className="relative" />
    </a>
  );
}
