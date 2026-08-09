import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { swiftHaulConfig } from "@/lib/config";
import { buildWhatsAppUrl, bookingWhatsAppMessage } from "@/lib/whatsapp";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#routes", label: "Routes" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/book", label: "Book a Delivery" },
];

export default function Footer() {
  const { phone, email } = swiftHaulConfig.contact;

  return (
    <footer className="bg-navy-950 py-14 text-white/70">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <Logo variant="light" />
            <p className="mt-3 text-sm text-white/50">{swiftHaulConfig.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-yellow-500" />
                {phone}
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(bookingWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <MessageCircle size={15} className="text-yellow-500" />
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-yellow-500" />
                {email}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} {swiftHaulConfig.brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
