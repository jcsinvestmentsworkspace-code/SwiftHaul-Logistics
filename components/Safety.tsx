import { AlertTriangle } from "lucide-react";
import Reveal from "./Reveal";

const PROHIBITED = [
  "Illegal substances",
  "Weapons or ammunition",
  "Explosives or flammable material",
  "Hazardous chemicals",
];

export default function Safety() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-white p-7 sm:flex-row sm:items-start sm:gap-8 sm:p-9">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-500/15 text-yellow-600">
              <AlertTriangle size={22} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                What we can&apos;t transport
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-soft">
                SwiftHaul cannot transport dangerous, illegal, hazardous, or
                otherwise prohibited items. This includes, but isn&apos;t
                limited to:
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PROHIBITED.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-paper-dim px-3 py-2 text-xs font-medium text-navy-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-soft">
                For any ambiguous or borderline item, SwiftHaul may refuse it
                if it creates a safety or legal risk.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
