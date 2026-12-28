"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Purchase } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TextareaField } from "@/components/forms/form-fields";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { purchaseReturnSchema, type PurchaseReturnFormValues } from "@/lib/validations/purchase";
import { formatDate } from "@/lib/utils/format";
import { usePurchaseReturn } from "./hooks";

interface PurchaseReturnDialogProps {
  purchase: Purchase;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PurchaseReturnDialog({ purchase, open, onOpenChange }: PurchaseReturnDialogProps) {
  const createReturn = usePurchaseReturn();
  const [pending, setPending] = useState<PurchaseReturnFormValues | null>(null);
  const form = useForm<PurchaseReturnFormValues>({
    resolver: zodResolver(purchaseReturnSchema),
    defaultValues: { reason: "", quantities: purchase.items.map(() => 0) },
  });

  const onSubmit = (values: PurchaseReturnFormValues) => {
    let valid = values.quantities.some((q) => q > 0);
    if (!valid) form.setError("root", { message: "Enter a return quantity for at least one item." });
    values.quantities.forEach((q, i) => {
      const max = purchase.items[i].quantity + purchase.items[i].freeQuantity;
      if (q > max) {
        form.setError(`quantities.${i}`, { message: `Max ${max}` });
        valid = false;
      }
    });
    if (valid) setPending(values);
  };

  const confirm = () => {
    if (!pending) return;
    createReturn.mutate(
      {
        purchaseId: purchase.id,
        reason: pending.reason,
        items: purchase.items
          .map((item, i) => ({ medicineId: item.medicineId, batchNumber: item.batchNumber, quantity: pending.quantities[i] }))
          .filter((item) => item.quantity > 0),
      },
      {
        onSuccess: () => {
          setPending(null);
          form.reset();
          onOpenChange(false);
        },
        onError: () => setPending(null),
      },
    );
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Return to supplier · {purchase.purchaseNumber}</DialogTitle>
            <DialogDescription>Returned units are deducted from the matching batch in inventory.</DialogDescription>
          </DialogHeader>
          <form id="purchase-return-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <ul className="divide-y rounded-lg border">
              {purchase.items.map((item, index) => (
                <li key={`${item.medicineId}-${item.batchNumber}`} className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{item.medicineName}</p>
                    <p className="text-xs text-muted-foreground">
                      Batch {item.batchNumber} · Exp {formatDate(item.expiryDate, "MMM yyyy")} · Received {item.quantity + item.freeQuantity}
                    </p>
                  </div>
                  <Controller
                    control={form.control}
                    name={`quantities.${index}`}
                    render={({ field, fieldState }) => (
                      <div className="w-24 shrink-0">
                        <Input
                          type="number"
                          min={0}
                          aria-label={`Return quantity for ${item.medicineName}`}
                          aria-invalid={fieldState.invalid || undefined}
                          value={Number.isNaN(field.value) ? "" : String(field.value)}
                          onChange={(e) => field.onChange(e.target.value === "" ? Number.NaN : Number(e.target.value))}
                        />
                        {fieldState.error && <p className="mt-1 text-xs text-destructive">{fieldState.error.message}</p>}
                      </div>
                    )}
                  />
                </li>
              ))}
            </ul>
            <TextareaField control={form.control} name="reason" label="Reason for return" placeholder="Damaged in transit, near expiry, wrong item…" required />
            {form.formState.errors.root && <p role="alert" className="text-sm text-destructive">{form.formState.errors.root.message}</p>}
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" form="purchase-return-form">Review return</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(value) => !value && setPending(null)}
        title="Confirm purchase return?"
        description={`${pending?.quantities.reduce((s, q) => s + (q || 0), 0) ?? 0} units will be removed from inventory and the purchase marked as returned.`}
        confirmLabel="Process return"
        loading={createReturn.isPending}
        onConfirm={confirm}
      />
    </>
  );
}
