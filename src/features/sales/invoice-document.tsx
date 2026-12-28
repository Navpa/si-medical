import type { Sale, StoreSettings, TaxSettings } from "@/types";
import { calculateLine } from "@/lib/utils/invoice";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils/format";

interface InvoiceDocumentProps {
  sale: Sale;
  store: StoreSettings;
  tax: TaxSettings;
  hsnByMedicine: Record<string, string>;
}

export function InvoiceDocument({ sale, store, tax, hsnByMedicine }: InvoiceDocumentProps) {
  const half = sale.taxTotal / 2;
  const { address } = store;
  return (
    <article className="rounded-xl border bg-white p-6 shadow-sm print:border-0 print:p-0 print:shadow-none sm:p-8" aria-label={`Invoice ${sale.invoiceNumber}`}>
      <header className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-secondary">{store.pharmacyName}</h2>
          <p className="text-sm text-muted-foreground">{store.legalName}</p>
          <p className="text-sm text-muted-foreground">{address.line1}, {address.city}, {address.state} {address.pincode}</p>
          <p className="text-sm text-muted-foreground">{store.phone} · {store.email}</p>
          <p className="mt-1 text-xs text-muted-foreground">GSTIN {store.gstin} · DL {store.drugLicenseNumber}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">Tax Invoice</p>
          <p className="font-mono text-lg font-semibold">{sale.invoiceNumber}</p>
          <p className="text-sm text-muted-foreground">{formatDateTime(sale.createdAt)}</p>
        </div>
      </header>
      <section className="grid gap-4 border-b py-4 text-sm sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase">Billed to</p>
          <p className="font-medium">{sale.customerName}</p>
          {sale.customerPhone && <p className="text-muted-foreground">{sale.customerPhone}</p>}
        </div>
        <div className="sm:text-right">
          {sale.prescriptionNumber && <p>Prescription: <span className="font-medium">{sale.prescriptionNumber}</span></p>}
          <p>Payment: <span className="font-medium uppercase">{sale.paymentMethod}</span></p>
          <p>Billed by: {sale.soldBy}</p>
        </div>
      </section>
      <div className="overflow-x-auto py-4">
        <table className="w-full text-sm">
          <thead className="border-b text-left text-xs text-muted-foreground uppercase">
            <tr>
              <th className="py-2 pr-2">#</th>
              <th className="py-2 pr-2">Item</th>
              {tax.showHsnOnInvoice && <th className="py-2 pr-2">HSN</th>}
              <th className="py-2 pr-2">Batch / Exp</th>
              <th className="py-2 pr-2 text-right">Qty</th>
              <th className="py-2 pr-2 text-right">MRP</th>
              <th className="py-2 pr-2 text-right">Disc</th>
              <th className="py-2 pr-2 text-right">GST</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {sale.items.map((item, index) => {
              const line = calculateLine({ quantity: item.quantity, unitPrice: item.mrp, discountPercent: item.discountPercent, gstRate: item.gstRate });
              return (
                <tr key={item.batchId}>
                  <td className="py-2 pr-2">{index + 1}</td>
                  <td className="py-2 pr-2 font-medium">
                    {item.medicineName}
                    {item.returnedQuantity > 0 && <span className="block text-xs text-amber-700">Returned: {item.returnedQuantity}</span>}
                  </td>
                  {tax.showHsnOnInvoice && <td className="py-2 pr-2">{hsnByMedicine[item.medicineId] ?? "—"}</td>}
                  <td className="py-2 pr-2 font-mono text-xs">{item.batchNumber}<br />{formatDate(item.expiryDate, "MM/yy")}</td>
                  <td className="py-2 pr-2 text-right">{item.quantity}</td>
                  <td className="py-2 pr-2 text-right">{formatCurrency(item.mrp)}</td>
                  <td className="py-2 pr-2 text-right">{item.discountPercent}%</td>
                  <td className="py-2 pr-2 text-right">{item.gstRate}%</td>
                  <td className="py-2 text-right">{formatCurrency(line.total)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <section className="flex justify-end border-t pt-4">
        <dl className="w-full max-w-xs space-y-1 text-sm">
          {([
            ["Subtotal", formatCurrency(sale.subtotal)],
            ["Discount", `− ${formatCurrency(sale.discountTotal)}`],
            ["CGST", formatCurrency(half)],
            ["SGST", formatCurrency(half)],
          ] as const).map(([label, value]) => (
            <div key={label} className="flex justify-between"><dt className="text-muted-foreground">{label}</dt><dd>{value}</dd></div>
          ))}
          <div className="flex justify-between border-t pt-2 text-base font-semibold text-secondary"><dt>Grand total</dt><dd>{formatCurrency(sale.grandTotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Amount received</dt><dd>{formatCurrency(sale.amountReceived)}</dd></div>
          {sale.amountReceived < sale.grandTotal && (
            <div className="flex justify-between text-red-600"><dt>Balance due</dt><dd>{formatCurrency(sale.grandTotal - sale.amountReceived)}</dd></div>
          )}
        </dl>
      </section>
      {tax.invoiceFooter && <footer className="mt-6 border-t pt-4 text-center text-xs text-muted-foreground">{tax.invoiceFooter}</footer>}
    </article>
  );
}
