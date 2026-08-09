// ─────────────────────────────────────────────────────────────
// SwiftHaul Logistics — central business configuration.
// Change pricing, contact info, and routes here only.
// ─────────────────────────────────────────────────────────────

export type RouteStatus = "available" | "coming-soon";

export interface SwiftHaulRoute {
  id: string;
  from: string;
  to: string;
  kind: "campus" | "intercity";
  status: RouteStatus;
  /** Short note shown on the route card */
  note?: string;
}

export const swiftHaulConfig = {
  brandName: "SwiftHaul Logistics",
  shortName: "SwiftHaul",
  tagline: "Student logistics, simplified.",

  pricing: {
    // GH₵ per kg for local/campus routes.
    localRatePerKg: 5.00,
    // Placeholder minimum fare — adjust freely, not surfaced prominently.
    minimumFare: 15,
    currencySymbol: "GH₵",
  },

  contact: {
    // Replace with real business details before going live.
    phone: "+233 27 128 5755",
    whatsapp: "233271285755", // digits only, international format, no leading +
    email: "swifthaullogistics889@gmail.com",
  },

  universities: [
    { id: "legon", label: "University of Ghana (Legon)" },
    { id: "wiuc", label: "WIUC — Wisconsin International University College" },
    { id: "other", label: "Other" },
  ],

  routes: [
    {
      id: "legon-kumasi",
      from: "Legon",
      to: "Kumasi",
      kind: "intercity",
      status: "available",
      note: "Our most popular intercity run.",
    },
    {
      id: "legon-wiuc",
      from: "Legon",
      to: "WIUC",
      kind: "campus",
      status: "available",
      note: "Same-day campus-to-campus.",
    },
    {
      id: "accra-takoradi",
      from: "Accra",
      to: "Takoradi",
      kind: "intercity",
      status: "coming-soon",
    },
    {
      id: "accra-tamale",
      from: "Accra",
      to: "Tamale",
      kind: "intercity",
      status: "coming-soon",
    },
  ] as SwiftHaulRoute[],

  drivers: {
    verifiedCount: 2,
  },
};

export type SwiftHaulConfig = typeof swiftHaulConfig;
