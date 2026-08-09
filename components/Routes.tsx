import { ArrowRight } from "lucide-react";
import { swiftHaulConfig } from "@/lib/config";
import Reveal from "./Reveal";

export default function Routes() {
  return (
    <section id="routes" className="bg-navy-900 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-yellow-500">
            Routes
          </span>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-bold text-white sm:text-4xl">
            Where SwiftHaul moves luggage today.
          </h2>
          <p className="mt-4 max-w-lg text-white/60">
            We&apos;re starting focused — campus and intercity routes are added
            as our driver network grows.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {swiftHaulConfig.routes.map((route, i) => {
            const isAvailable = route.status === "available";
            return (
              <Reveal key={route.id} delay={i * 90}>
                <div
                  className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                    isAvailable
                      ? "border-white/10 bg-white/[0.04] hover:border-yellow-500/40 hover:bg-white/[0.06]"
                      : "border-white/5 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        isAvailable
                          ? "bg-yellow-500/15 text-yellow-500"
                          : "bg-white/5 text-white/40"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isAvailable ? "bg-yellow-500 animate-blink" : "bg-white/30"
                        }`}
                      />
                      {isAvailable ? "Available" : "Coming Soon"}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wide text-white/30">
                      {route.kind === "campus" ? "Campus" : "Intercity"}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="font-display text-2xl font-bold text-white">
                      {route.from}
                    </span>
                    <ArrowRight
                      size={20}
                      className={`shrink-0 transition-transform duration-300 ${
                        isAvailable ? "text-yellow-500 group-hover:translate-x-1.5" : "text-white/20"
                      }`}
                    />
                    <span className="font-display text-2xl font-bold text-white">
                      {route.to}
                    </span>
                  </div>

                  {route.note && (
                    <p className="mt-3 text-sm text-white/50">{route.note}</p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
