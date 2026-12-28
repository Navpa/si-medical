"use client";

import { useMemo } from "react";
import { useBatches } from "@/features/inventory/hooks";
import { daysUntilExpiry } from "@/lib/utils/expiry";

/** Splits in-stock batches into expiry windows. */
export function useExpiryBatches() {
  const query = useBatches();
  const groups = useMemo(() => {
    const live = (query.data ?? []).filter((b) => b.quantity > 0);
    const days = (expiry: string) => daysUntilExpiry(expiry);
    return {
      expired: live.filter((b) => days(b.expiryDate) < 0),
      within30: live.filter((b) => days(b.expiryDate) >= 0 && days(b.expiryDate) <= 30),
      within60: live.filter((b) => days(b.expiryDate) >= 0 && days(b.expiryDate) <= 60),
    };
  }, [query.data]);
  return { ...query, groups };
}

export const costValue = (batches: { quantity: number; purchasePrice: number }[]) =>
  batches.reduce((sum, b) => sum + b.quantity * b.purchasePrice, 0);
