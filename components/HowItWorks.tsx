import { ClipboardList, PhoneCall, PackageCheck, Home } from "lucide-react";
import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Book",
    icon: ClipboardList,
    body: "Tell us where your luggage is going and provide your details.",
  },
  {
    n: "02",
    title: "Confirm",
    icon: PhoneCall,
    body: "A SwiftHaul coordinator reviews your request and confirms the route, availability, and final price.",
  },
  {
    n: "03",
    title: "Pickup",
    icon: PackageCheck,
    body: "A verified SwiftHaul driver collects your luggage.",
  },
  {
    n: "04",
    title: "Deliver",
    icon: Home,
    body: "Your luggage reaches its destination and delivery is confirmed.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
            How it works
          </span>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-bold text-navy-900 sm:text-4xl">
            Book. We pick up. You get it delivered.
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* connecting line for large screens */}
          <div className="pointer-events-none absolute top-[38px] left-0 hidden h-px w-full bg-line lg:block" />

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.n} delay={i * 100}>
                <div className="group relative rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-900/20 hover:shadow-xl hover:shadow-navy-900/5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-bold text-line group-hover:text-yellow-500 transition-colors duration-300">
                      {step.n}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-yellow-500 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
