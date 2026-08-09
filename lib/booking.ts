import { swiftHaulConfig } from "./config";

/**
 * Generates a temporary, client-side-only booking reference for
 * communication purposes. This is NOT a database-backed ID.
 * Format: SH-<year>-<4 random alphanumeric chars>
 */
export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SH-${year}-${suffix}`;
}

export interface PriceEstimate {
  applicable: boolean;
  amount: number | null;
  belowMinimum: boolean;
  label: string;
}

/**
 * Estimates a local/campus delivery price from weight in kg.
 * Intercity routes are never auto-priced — they're confirmed manually.
 */
export function estimateLocalPrice(weightKg: number): PriceEstimate {
  const { localRatePerKg, minimumFare, currencySymbol } = swiftHaulConfig.pricing;

  if (!weightKg || weightKg <= 0) {
    return { applicable: false, amount: null, belowMinimum: false, label: "" };
  }

  const raw = weightKg * localRatePerKg;
  const belowMinimum = raw < minimumFare;
  const amount = Math.max(raw, minimumFare);

  return {
    applicable: true,
    amount,
    belowMinimum,
    label: `${currencySymbol}${amount.toFixed(2)}`,
  };
}
