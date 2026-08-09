import { BadgeCheck, PackageCheck, ClipboardCheck, Headset } from "lucide-react";
import Reveal from "./Reveal";
import { swiftHaulConfig } from "@/lib/config";

const INDICATORS = [
  { icon: BadgeCheck, label: "Verified driver partners" },
  { icon: ClipboardCheck, label: "Pickup confirmation" },
  { icon: PackageCheck, label: "Delivery confirmation" },
  { icon: Headset, label: "Human support" },
];

export default function Trust() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
              Trust
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
              Your luggage matters.
            </h2>
            <p className="mt-4 max-w-md text-ink-soft">
              SwiftHaul coordinates every delivery with{" "}
              {swiftHaulConfig.drivers.verifiedCount} verified driver partners
              and confirms both pickup and delivery — from the first message
              to the last handshake.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {INDICATORS.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={i * 100} scale>
                  <div className="flex h-full flex-col items-start gap-3 rounded-2xl border border-line bg-white p-5 transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-yellow-500">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm font-medium text-navy-900">{item.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
