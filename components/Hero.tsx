import Link from "next/link";
import { ArrowRight, ShieldCheck, MapPinned, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import RouteGraphic from "./RouteGraphic";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-yellow-500/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-navy-600/40 blur-[90px]"
        aria-hidden="true"
      />

      <div className="container-px relative mx-auto grid max-w-6xl gap-12 pb-16 pt-12 md:grid-cols-2 md:items-center md:pb-24 md:pt-20">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
              Now live at Legon &amp; WIUC
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display mt-5 text-[2.5rem] font-bold leading-[1.05] text-white sm:text-6xl">
              Move your luggage.
              <br />
              Skip the <span className="text-yellow-500">hassle.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 max-w-md text-lg text-white/70">
              Student-friendly luggage pickup and delivery between campuses,
              cities, and home.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-yellow-500 px-7 py-4 text-base font-semibold text-navy-900 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                Book a Delivery
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/#routes"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Routes
              </Link>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap size={16} className="text-yellow-500" />
                Student-focused
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-yellow-500" />
                Verified drivers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinned size={16} className="text-yellow-500" />
                Convenient pickup
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal scale delay={200}>
          <RouteGraphic />
        </Reveal>
      </div>
    </section>
  );
}
