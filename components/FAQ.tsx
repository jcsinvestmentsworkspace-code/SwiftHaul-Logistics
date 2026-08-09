"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const FAQS = [
  {
    q: "How does SwiftHaul work?",
    a: "You submit a booking request with your pickup and delivery details. A SwiftHaul coordinator reviews it, confirms the route and price, and a verified driver handles pickup and delivery.",
  },
  {
    q: "How much does delivery cost?",
    a: "Local and campus deliveries start from GH₵1.20/kg. Intercity deliveries are route-based — a coordinator confirms the final price after your booking request.",
  },
  {
    q: "Is GH₵1.20/kg available on every route?",
    a: "No. That rate applies to local/campus routes. Intercity routes depend on distance, weight, and driver availability, so pricing is confirmed manually.",
  },
  {
    q: "How do I know my luggage is safe?",
    a: "We work only with verified driver partners, and every booking includes pickup and delivery confirmation from our team.",
  },
  {
    q: "Can I send fragile items?",
    a: "Yes, but let us know in the booking form so we can pass on handling instructions to your driver.",
  },
  {
    q: "What items cannot be transported?",
    a: "SwiftHaul cannot transport illegal, dangerous, or hazardous items. See the Safety section below for details.",
  },
  {
    q: "How do I know when my luggage is delivered?",
    a: "Your coordinator confirms delivery with you directly, typically via phone or WhatsApp.",
  },
  {
    q: "Can someone else receive my luggage?",
    a: "Yes — just add their name and phone number as the recipient when booking.",
  },
  {
    q: "Do I need an account?",
    a: "No. This version of SwiftHaul doesn't require an account — just submit a booking request and a coordinator will take it from there.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper-dim py-20 sm:py-28">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
            FAQ
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Questions, answered honestly.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className="font-medium text-navy-900">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-navy-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="grid overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
