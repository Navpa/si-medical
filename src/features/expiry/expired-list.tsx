"use client";

import { CalendarX2, IndianRupee } from "lucide-react";
import { StatCard } from "@/components/common/stat-card";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import { ExpiryTable } from "./expiry-table";
import { costValue, useExpiryBatches } from "./use-expiry-batches";

export function ExpiredList() {
  const { groups, isLoading, error, refetch } = useExpiryBatches();
  const units = groups.expired.reduce((s, b) => s + b.quantity, 0);
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard title="Expired units in stock" value={formatNumber(units)} hint={`${groups.expired.length} batch(es)`} icon={CalendarX2} tone="danger" />
        <StatCard title="Potential loss (cost)" value={formatCurrency(costValue(groups.expired))} hint="Write off or return to supplier" icon={IndianRupee} tone="warning" />
      </div>
      <ExpiryTable batches={groups.expired} isLoading={isLoading} error={error} onRetry={() => void refetch()} emptyTitle="No expired stock" />
    </div>
  );
}
