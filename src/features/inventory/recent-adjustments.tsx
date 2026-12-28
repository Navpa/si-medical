"use client";

import { SectionCard } from "@/components/common/section-card";
import { EmptyState, ErrorState } from "@/components/common/state-views";
import { Skeleton } from "@/components/ui/skeleton";
import { TRANSACTION_TYPE_LABELS } from "@/lib/constants/options";
import { formatDateTime } from "@/lib/utils/format";
import { useStockTransactions } from "./hooks";

const ADJUSTMENT_TYPES = new Set(["adjustment_in", "adjustment_out", "expired_writeoff", "purchase_return"]);

export function RecentAdjustments() {
  const { data, isLoading, error, refetch } = useStockTransactions();
  const rows = (data ?? []).filter((t) => ADJUSTMENT_TYPES.has(t.type)).slice(0, 10);

  return (
    <SectionCard title="Recent adjustments" description="Last 10 manual stock changes.">
      {isLoading ? (
        <div className="space-y-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-10" />)}</div>
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : rows.length === 0 ? (
        <EmptyState title="No adjustments yet" description="Adjustments you save will appear here." />
      ) : (
        <ul className="divide-y">
          {rows.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-3 py-3 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium text-secondary">{t.medicineName} <span className="font-mono text-xs text-muted-foreground">· {t.batchNumber}</span></p>
                <p className="text-xs text-muted-foreground">{TRANSACTION_TYPE_LABELS[t.type]} · {formatDateTime(t.createdAt)}{t.note ? ` · ${t.note}` : ""}</p>
              </div>
              <span className={t.quantity > 0 ? "font-semibold text-green-700" : "font-semibold text-red-600"}>
                {t.quantity > 0 ? "+" : ""}{t.quantity}
              </span>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
