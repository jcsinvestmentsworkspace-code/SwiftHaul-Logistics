import { GraduationCap, ShieldCheck, Wallet, Truck } from "lucide-react";
import Reveal from "./Reveal";

const BENEFITS = [
  {
    icon: GraduationCap,
    title: "Student-first",
    body: "Built around the way students actually move between campus and home.",
  },
  {
    icon: ShieldCheck,
    title: "Verified drivers",
    body: "We work with verified driver partners for every pickup.",
  },
  {
    icon: Wallet,
    title: "Affordable",
    body: "Student-friendly pricing starting from GH₵5.00/kg for applicable local services.",
  },
  {
    icon: Truck,
    title: "Intercity delivery",
    body: "Move luggage between major destinations without the usual hassle.",
  },
];

export default function WhySwiftHaul() {
  return (
    <section className="bg-paper-dim py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
            Why SwiftHaul
          </span>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-bold text-navy-900 sm:text-4xl">
            Logistics that actually gets student life.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal key={b.title} delay={i * 90}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-sm shadow-navy-900/[0.02] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-900/5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-500/15 text-yellow-600">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold text-navy-900">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
