import { differenceInCalendarDays, parseISO } from "date-fns";
import type { Batch, ExpiryStatus } from "@/types";

export function daysUntilExpiry(expiryDate: string, today = new Date()): number {
  return differenceInCalendarDays(parseISO(expiryDate), today);
}

/** expired: < 0 days, critical: <= 30, warning: <= 60, otherwise good. */
export function getExpiryStatus(expiryDate: string, today = new Date()): ExpiryStatus {
  const days = daysUntilExpiry(expiryDate, today);
  if (days < 0) return "expired";
  if (days <= 30) return "critical";
  if (days <= 60) return "warning";
  return "good";
}

/** First-Expiry-First-Out: sellable batches ordered by nearest expiry. */
export function sortBatchesByFefo<T extends Pick<Batch, "expiryDate" | "quantity">>(
  batches: T[],
  today = new Date(),
): T[] {
  return batches
    .filter((batch) => batch.quantity > 0 && daysUntilExpiry(batch.expiryDate, today) >= 0)
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate));
}
