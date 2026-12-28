import type { TopSellingMedicine } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { EmptyState } from "@/components/common/state-views";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export function TopSelling({ items }: { items: TopSellingMedicine[] }) {
  const max = Math.max(1, ...items.map((i) => i.quantitySold));
  return (
    <SectionCard title="Top Selling Medicines" description="By units sold">
      {items.length === 0 ? (
        <EmptyState title="No sales data yet" />
      ) : (
        <ol className="space-y-4">
          {items.map((item, index) => (
            <li key={item.medicineId} className="space-y-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold">{index + 1}</span>
                  <span className="truncate font-medium">{item.name}</span>
                </span>
                <span className="shrink-0 text-muted-foreground">
                  {formatNumber(item.quantitySold)} units · {formatCurrency(item.revenue)}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-primary" style={{ width: `${(item.quantitySold / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </SectionCard>
  );
}
