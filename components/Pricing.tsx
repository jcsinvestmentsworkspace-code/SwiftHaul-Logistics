import Link from "next/link";
import { Check } from "lucide-react";
import { swiftHaulConfig } from "@/lib/config";
import Reveal from "./Reveal";

export default function Pricing() {
  const { localRatePerKg, currencySymbol } = swiftHaulConfig.pricing;
  const examples = [25, 50, 100];

  return (
    <section id="pricing" className="bg-paper py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
            Pricing
          </span>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-bold text-navy-900 sm:text-4xl">
            Simple, student-friendly pricing.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Local / campus card */}
          <Reveal className="lg:col-span-2" scale>
            <div className="relative h-full overflow-hidden rounded-3xl bg-navy-900 p-8 text-white">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-500/20 blur-3xl"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow-500">
                Local / Campus
              </p>
              <p className="font-display mt-3 text-4xl font-bold">
                From {currencySymbol}
                {localRatePerKg.toFixed(2)}
                <span className="text-lg font-medium text-white/50">/kg</span>
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/70">
                {examples.map((kg) => (
                  <li key={kg} className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span>{kg} kg</span>
                    <span className="font-semibold text-white">
                      {currencySymbol}
                      {(kg * localRatePerKg).toFixed(2)} estimated
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-white/40">
                A minimum fare may apply on very light bookings. Final price is
                always confirmed by a coordinator.
              </p>

              <Link
                href="/book"
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-yellow-500 px-6 py-3.5 text-sm font-semibold text-navy-900 transition-transform hover:-translate-y-0.5"
              >
                Book a Delivery
              </Link>
            </div>
          </Reveal>

          {/* Intercity card */}
          <Reveal className="lg:col-span-3" scale delay={120}>
            <div className="h-full rounded-3xl border border-line bg-white p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-navy-600">
                Intercity
              </p>
              <p className="font-display mt-3 text-4xl font-bold text-navy-900">
                Route-based pricing
              </p>
              <p className="mt-4 max-w-md text-ink-soft">
                The final price for intercity deliveries depends on the route,
                luggage weight, and driver availability. You&apos;ll get a
                confirmed price from a coordinator before pickup.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Depends on route (e.g. Legon → Kumasi)",
                  "Depends on total luggage weight",
                  "Subject to driver availability",
                  "A minimum fare may apply where applicable",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check size={16} className="mt-0.5 shrink-0 text-yellow-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
