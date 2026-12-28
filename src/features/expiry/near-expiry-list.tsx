"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils/format";
import { ExpiryTable } from "./expiry-table";
import { costValue, useExpiryBatches } from "./use-expiry-batches";

export function NearExpiryList() {
  const [range, setRange] = useState<30 | 60>(30);
  const { groups, isLoading, error, refetch } = useExpiryBatches();
  const rows = range === 30 ? groups.within30 : groups.within60;
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Expiry window" className="inline-flex rounded-lg border bg-card p-1">
          {([30, 60] as const).map((days) => (
            <Button key={days} size="sm" variant={range === days ? "default" : "ghost"} aria-pressed={range === days} onClick={() => setRange(days)}>
              Within {days} days
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {rows.length} batch(es) · {formatCurrency(costValue(rows))} at cost. Prioritise these via FEFO billing.
        </p>
      </div>
      <ExpiryTable batches={rows} isLoading={isLoading} error={error} onRetry={() => void refetch()} emptyTitle={`Nothing expiring within ${range} days`} />
    </div>
  );
}
