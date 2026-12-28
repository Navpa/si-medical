"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/common/section-card";
import { NumberField, SelectField, TextareaField } from "@/components/forms/form-fields";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { useMedicines } from "@/features/medicines/hooks";
import { ADJUSTMENT_REASONS } from "@/lib/constants/options";
import { formatDate } from "@/lib/utils/format";
import { daysUntilExpiry } from "@/lib/utils/expiry";
import { stockAdjustmentSchema, type StockAdjustmentFormValues } from "@/lib/validations/inventory";
import { useAdjustStock, useBatches } from "./hooks";

const DEFAULTS: StockAdjustmentFormValues = {
  medicineId: "",
  batchId: "",
  type: "decrease",
  quantity: Number.NaN,
  reason: "count_correction",
  note: "",
};

const TYPE_OPTIONS = [
  { value: "decrease", label: "Decrease stock (−)" },
  { value: "increase", label: "Increase stock (+)" },
];

export function StockAdjustmentForm() {
  const form = useForm<StockAdjustmentFormValues>({ resolver: zodResolver(stockAdjustmentSchema), defaultValues: DEFAULTS });
  const { control } = form;
  const medicineId = useWatch({ control, name: "medicineId" });
  const batchId = useWatch({ control, name: "batchId" });
  const { data: medicines = [] } = useMedicines();
  const batches = useBatches(medicineId || undefined);
  const adjust = useAdjustStock();
  const [pending, setPending] = useState<StockAdjustmentFormValues | null>(null);

  const batchList = medicineId ? (batches.data ?? []) : [];
  const selectedBatch = batchList.find((b) => b.id === batchId);
  const batchOptions = batchList.map((b) => ({
    value: b.id,
    label: `${b.batchNumber} · Exp ${formatDate(b.expiryDate, "MMM yyyy")} · ${b.quantity} units${daysUntilExpiry(b.expiryDate) < 0 ? " (expired)" : ""}`,
  }));

  const submit = (values: StockAdjustmentFormValues) =>
    adjust.mutate(values, {
      onSuccess: () => {
        setPending(null);
        form.reset({ ...DEFAULTS, medicineId: values.medicineId });
      },
    });

  const onSubmit = (values: StockAdjustmentFormValues) => {
    if (values.type === "decrease" && selectedBatch && values.quantity > selectedBatch.quantity) {
      form.setError("quantity", { message: `Only ${selectedBatch.quantity} units available in this batch` });
      return;
    }
    if (values.type === "decrease") setPending(values);
    else submit(values);
  };

  return (
    <SectionCard title="New adjustment" description="Adjustments are recorded per batch with a reason for audit.">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            control={control}
            name="medicineId"
            label="Medicine"
            required
            placeholder="Select medicine"
            options={medicines.map((m) => ({ value: m.id, label: `${m.name} (${m.totalStock})` }))}
          />
          <SelectField
            control={control}
            name="batchId"
            label="Batch (FEFO order)"
            required
            disabled={!medicineId || batches.isLoading}
            placeholder={medicineId ? (batchOptions.length ? "Select batch" : "No batches") : "Select a medicine first"}
            options={batchOptions}
          />
          <SelectField control={control} name="type" label="Adjustment type" options={TYPE_OPTIONS} required />
          <NumberField control={control} name="quantity" label="Quantity" min={1} required description={selectedBatch ? `Current batch balance: ${selectedBatch.quantity}` : undefined} />
          <SelectField control={control} name="reason" label="Reason" options={ADJUSTMENT_REASONS} required />
          <TextareaField control={control} name="note" label="Note" placeholder="Required when reason is Other" rows={2} />
        </div>
        <div className="flex justify-end border-t pt-4">
          <Button type="submit" disabled={adjust.isPending}>
            {adjust.isPending ? <Loader2 className="animate-spin" /> : <Save />}
            Save adjustment
          </Button>
        </div>
      </form>
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(open) => !open && setPending(null)}
        title="Confirm stock decrease"
        description={`Remove ${pending?.quantity ?? 0} unit(s) from batch ${selectedBatch?.batchNumber ?? ""}? This is recorded in stock history.`}
        confirmLabel="Decrease stock"
        loading={adjust.isPending}
        onConfirm={() => pending && submit(pending)}
      />
    </SectionCard>
  );
}
