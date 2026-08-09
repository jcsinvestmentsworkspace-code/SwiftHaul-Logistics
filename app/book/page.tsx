import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Delivery | SwiftHaul Logistics",
  description:
    "Book luggage pickup and delivery with SwiftHaul. Tell us your route, luggage details, and preferred pickup time.",
};

export default function BookPage() {
  return (
    <div className="bg-paper-dim py-12 sm:py-16">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
            Booking
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Book a delivery
          </h1>
          <p className="mt-3 text-ink-soft">
            Fill in your details below. A SwiftHaul coordinator will confirm
            your route, pickup time, and final price shortly after.
          </p>
        </div>

        <BookingForm />
      </div>
    </div>
  );
}
