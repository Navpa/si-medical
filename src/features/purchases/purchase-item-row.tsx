"use client";

import { Controller, useWatch, type Control, type UseFormSetValue } from "react-hook-form";
import { Trash2 } from "lucide-react";
import type { Medicine } from "@/types";
import { Button } from "@/components/ui/button";
import { AppSelect } from "@/components/forms/app-select";
import { FormFieldShell } from "@/components/forms/form-field-shell";
import { NumberField, TextField } from "@/components/forms/form-fields";
import { calculateLine } from "@/lib/utils/invoice";
import { formatCurrency } from "@/lib/utils/format";
import type { PurchaseFormValues } from "@/lib/validations/purchase";

interface PurchaseItemRowProps {
  index: number;
  control: Control<PurchaseFormValues>;
  setValue: UseFormSetValue<PurchaseFormValues>;
  medicines: Medicine[];
  onRemove: () => void;
  canRemove: boolean;
}

const safe = (n: number) => (Number.isFinite(n) ? n : 0);

export function PurchaseItemRow({ index, control, setValue, medicines, onRemove, canRemove }: PurchaseItemRowProps) {
  const item = useWatch({ control, name: `items.${index}` }) ?? {};
  const line = calculateLine({
    quantity: safe(item.quantity ?? 0),
    unitPrice: safe(item.purchasePrice ?? 0),
    discountPercent: safe(item.discountPercent ?? 0),
    gstRate: safe(item.gstRate ?? 0),
  });
  const options = medicines.map((m) => ({ value: m.id, label: `${m.name} (${m.strength})` }));

  const handleMedicineChange = (medicineId: string, onChange: (value: string) => void) => {
    onChange(medicineId);
    const medicine = medicines.find((m) => m.id === medicineId);
    if (!medicine) return;
    const opts = { shouldValidate: true } as const;
    setValue(`items.${index}.medicineName`, medicine.name);
    setValue(`items.${index}.purchasePrice`, medicine.purchasePrice, opts);
    setValue(`items.${index}.mrp`, medicine.mrp, opts);
    setValue(`items.${index}.gstRate`, medicine.gstRate, opts);
  };

  return (
    <div className="rounded-lg border bg-muted/20 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-secondary">Item {index + 1}</p>
        <div className="flex items-center gap-3">
          <span className="text-sm">
            Line total <span className="font-semibold">{formatCurrency(line.total)}</span>
          </span>
          <Button type="button" variant="ghost" size="icon-sm" onClick={onRemove} disabled={!canRemove} aria-label={`Remove item ${index + 1}`}>
            <Trash2 className="text-destructive" />
          </Button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <Controller
          control={control}
          name={`items.${index}.medicineId`}
          render={({ field, fieldState }) => (
            <FormFieldShell id={`item-${index}-medicine`} label="Medicine" error={fieldState.error?.message} required className="sm:col-span-2">
              <AppSelect
                id={`item-${index}-medicine`}
                value={field.value}
                onValueChange={(value) => handleMedicineChange(value, field.onChange)}
                options={options}
                placeholder="Select medicine"
                invalid={fieldState.invalid}
              />
            </FormFieldShell>
          )}
        />
        <TextField control={control} name={`items.${index}.batchNumber`} label="Batch no." required />
        <TextField control={control} name={`items.${index}.manufactureDate`} label="Mfg. date" type="date" required />
        <TextField control={control} name={`items.${index}.expiryDate`} label="Expiry date" type="date" required />
        <NumberField control={control} name={`items.${index}.quantity`} label="Quantity" min={1} required />
        <NumberField control={control} name={`items.${index}.freeQuantity`} label="Free qty" />
        <NumberField control={control} name={`items.${index}.purchasePrice`} label="Purchase price (₹)" step="0.01" required />
        <NumberField control={control} name={`items.${index}.mrp`} label="MRP (₹)" step="0.01" required />
        <NumberField control={control} name={`items.${index}.discountPercent`} label="Discount %" step="0.01" />
        <NumberField control={control} name={`items.${index}.gstRate`} label="GST %" step="0.01" required />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Taxable {formatCurrency(line.taxable)} · GST {formatCurrency(line.tax)} · Discount {formatCurrency(line.discount)}
      </p>
    </div>
  );
}
