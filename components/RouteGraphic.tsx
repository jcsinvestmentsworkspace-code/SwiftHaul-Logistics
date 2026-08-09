import { Luggage } from "lucide-react";

/**
 * The page's signature visual: a stylized route card showing a dashed
 * path between two campuses with a suitcase travelling along it —
 * built with SVG + CSS rather than stock delivery photography.
 */
export default function RouteGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="animate-float relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-8">
        <div className="mb-6 flex items-center justify-between text-xs font-medium uppercase tracking-wide text-white/50">
          <span>Live route</span>
          <span className="inline-flex items-center gap-1.5 text-yellow-500">
            <span className="animate-blink h-1.5 w-1.5 rounded-full bg-yellow-500" />
            In transit
          </span>
        </div>

        <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Route from Legon to Kumasi">
          <path
            id="route-path"
            d="M 30 150 C 100 40, 220 190, 290 60"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="3"
          />
          <path
            d="M 30 150 C 100 40, 220 190, 290 60"
            fill="none"
            stroke="#FFC928"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1 11"
            className="animate-dash"
          />

          {/* Origin pin */}
          <circle cx="30" cy="150" r="6" fill="#0B1F3A" stroke="#FFC928" strokeWidth="2.5" />
          {/* Destination pin */}
          <circle cx="290" cy="60" r="6" fill="#FFC928" />

          {/* Travelling marker */}
          <circle r="5.5" fill="#ffffff">
            <animateMotion dur="4s" repeatCount="indefinite" path="M 30 150 C 100 40, 220 190, 290 60" />
          </circle>
        </svg>

        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-white">Legon</p>
            <p className="text-xs text-white/50">Pickup confirmed</p>
          </div>
          <Luggage size={20} className="text-white/30" />
          <div className="text-right">
            <p className="font-display text-lg font-semibold text-white">Kumasi</p>
            <p className="text-xs text-white/50">Est. arrival today</p>
          </div>
        </div>
      </div>

      {/* Floating stat chip */}
      <div className="animate-float absolute -bottom-6 -left-6 hidden rounded-2xl border border-white/10 bg-navy-800/90 px-4 py-3 shadow-xl backdrop-blur-sm sm:block" style={{ animationDelay: "1.5s" }}>
        <p className="text-[10px] uppercase tracking-wide text-white/50">Verified drivers</p>
        <p className="font-display text-xl font-bold text-yellow-500">2 active</p>
      </div>
    </div>
  );
}
