import type { InvoiceTotals } from "@/lib/utils/invoice";
import { formatCurrency } from "@/lib/utils/format";

export function PosTotals({ totals }: { totals: InvoiceTotals }) {
  const half = totals.taxTotal / 2;
  const rows: [string, string][] = [
    ["Subtotal", formatCurrency(totals.subtotal)],
    ["Discount", `− ${formatCurrency(totals.discountTotal)}`],
    ["CGST", formatCurrency(half)],
    ["SGST", formatCurrency(half)],
  ];
  return (
    <dl className="space-y-1.5 rounded-lg bg-muted/50 p-3 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between">
          <dt className="text-muted-foreground">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div className="flex justify-between border-t pt-2 text-base font-semibold text-secondary">
        <dt>Grand total</dt>
        <dd>{formatCurrency(totals.grandTotal)}</dd>
      </div>
    </dl>
  );
}
