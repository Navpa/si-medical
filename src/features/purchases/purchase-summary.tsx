import type { InvoiceTotals } from "@/lib/utils/invoice";
import { formatCurrency } from "@/lib/utils/format";

interface PurchaseSummaryProps {
  totals: InvoiceTotals;
  paidAmount?: number;
}

export function PurchaseSummary({ totals, paidAmount }: PurchaseSummaryProps) {
  const rows: [string, number][] = [
    ["Subtotal", totals.subtotal],
    ["Discount", -totals.discountTotal],
    ["CGST", totals.taxTotal / 2],
    ["SGST", totals.taxTotal / 2],
  ];
  return (
    <dl className="space-y-2 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between">
          <dt className="text-muted-foreground">{label}</dt>
          <dd>{formatCurrency(value)}</dd>
        </div>
      ))}
      <div className="flex justify-between border-t pt-2 text-base font-semibold text-secondary">
        <dt>Grand total</dt>
        <dd>{formatCurrency(totals.grandTotal)}</dd>
      </div>
      {paidAmount !== undefined && (
        <>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Paid</dt>
            <dd>{formatCurrency(paidAmount)}</dd>
          </div>
          <div className="flex justify-between font-medium">
            <dt>Balance due</dt>
            <dd className={totals.grandTotal - paidAmount > 0 ? "text-red-600" : "text-green-700"}>
              {formatCurrency(Math.max(0, totals.grandTotal - paidAmount))}
            </dd>
          </div>
        </>
      )}
    </dl>
  );
}
