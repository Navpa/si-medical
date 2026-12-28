import type { Purchase } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { calculateLine } from "@/lib/utils/invoice";
import { formatCurrency, formatDate } from "@/lib/utils/format";

/** Line items with batch, expiry and per-line GST. Print friendly. */
export function PurchaseInvoiceItems({ purchase }: { purchase: Purchase }) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted/60">
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Medicine</TableHead>
            <TableHead>Batch</TableHead>
            <TableHead>Expiry</TableHead>
            <TableHead className="text-right">Qty</TableHead>
            <TableHead className="text-right">Free</TableHead>
            <TableHead className="text-right">Rate</TableHead>
            <TableHead className="text-right">MRP</TableHead>
            <TableHead className="text-right">Disc %</TableHead>
            <TableHead className="text-right">GST</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {purchase.items.map((item, index) => {
            const line = calculateLine({ quantity: item.quantity, unitPrice: item.purchasePrice, discountPercent: item.discountPercent, gstRate: item.gstRate });
            return (
              <TableRow key={`${item.medicineId}-${item.batchNumber}`}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium">{item.medicineName}</TableCell>
                <TableCell className="font-mono text-xs">{item.batchNumber}</TableCell>
                <TableCell>{formatDate(item.expiryDate, "MMM yyyy")}</TableCell>
                <TableCell className="text-right">{item.quantity}</TableCell>
                <TableCell className="text-right">{item.freeQuantity}</TableCell>
                <TableCell className="text-right">{formatCurrency(item.purchasePrice)}</TableCell>
                <TableCell className="text-right">{formatCurrency(item.mrp)}</TableCell>
                <TableCell className="text-right">{item.discountPercent}%</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(line.tax)}
                  <span className="block text-xs text-muted-foreground">@{item.gstRate}%</span>
                </TableCell>
                <TableCell className="text-right font-medium">{formatCurrency(line.total)}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
