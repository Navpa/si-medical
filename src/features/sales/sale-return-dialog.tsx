"use client";

import { useState } from "react";
import type { Sale } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormFieldShell } from "@/components/forms/form-field-shell";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { saleReturnSchema } from "@/lib/validations/sales";
import { calculateLine } from "@/lib/utils/invoice";
import { formatCurrency } from "@/lib/utils/format";
import { useSaleReturn } from "./hooks";

interface SaleReturnDialogProps {
  sale: Sale;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SaleReturnDialog({ sale, open, onOpenChange }: SaleReturnDialogProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const saleReturn = useSaleReturn();

  const refund = sale.items.reduce(
    (sum, i) => sum + calculateLine({ quantity: quantities[i.batchId] ?? 0, unitPrice: i.mrp, discountPercent: i.discountPercent, gstRate: i.gstRate }).total,
    0,
  );

  const review = () => {
    const parsed = saleReturnSchema.safeParse({ reason, quantities });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Invalid return");
    if (!Object.values(quantities).some((q) => q > 0)) return setError("Enter a return quantity for at least one item");
    setError("");
    setConfirming(true);
  };

  const close = () => {
    setQuantities({});
    setReason("");
    setError("");
    onOpenChange(false);
  };

  const submit = () =>
    saleReturn.mutate(
      {
        saleId: sale.id,
        reason: reason.trim(),
        items: Object.entries(quantities).filter(([, q]) => q > 0).map(([batchId, quantity]) => ({ batchId, quantity })),
      },
      { onSuccess: () => { setConfirming(false); close(); } },
    );

  return (
    <>
      <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Sales return · {sale.invoiceNumber}</DialogTitle>
            <DialogDescription>Returned units go back into their original batch.</DialogDescription>
          </DialogHeader>
          <ul className="divide-y rounded-lg border">
            {sale.items.map((item) => {
              const max = item.quantity - item.returnedQuantity;
              return (
                <li key={item.batchId} className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0 text-sm">
                    <p className="font-medium">{item.medicineName}</p>
                    <p className="text-xs text-muted-foreground">Batch {item.batchNumber} · sold {item.quantity} · returnable {max}</p>
                  </div>
                  <Input
                    type="number"
                    aria-label={`Return quantity for ${item.medicineName}`}
                    className="h-8 w-20"
                    min={0}
                    max={max}
                    disabled={max === 0}
                    value={quantities[item.batchId] ?? 0}
                    onChange={(e) => setQuantities((q) => ({ ...q, [item.batchId]: Math.min(Math.max(0, Math.floor(Number(e.target.value) || 0)), max) }))}
                  />
                </li>
              );
            })}
          </ul>
          <FormFieldShell id="return-reason" label="Reason" required error={error}>
            <Textarea id="return-reason" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Doctor changed prescription" />
          </FormFieldShell>
          <p className="text-sm">Refund amount: <span className="font-semibold">{formatCurrency(refund)}</span></p>
          <DialogFooter>
            <Button variant="outline" onClick={close}>Cancel</Button>
            <Button onClick={review}>Review return</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Process this return?"
        description={`Refund ${formatCurrency(refund)} and restore the returned units to stock. This cannot be undone.`}
        confirmLabel="Process return"
        loading={saleReturn.isPending}
        onConfirm={submit}
      />
    </>
  );
}
