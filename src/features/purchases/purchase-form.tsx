"use client";

import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Info, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/common/section-card";
import { FormActions } from "@/components/forms/form-actions";
import { NumberField, SelectField, TextField, TextareaField } from "@/components/forms/form-fields";
import { useMedicines } from "@/features/medicines/hooks";
import { useSupplierOptions } from "@/features/suppliers/hooks";
import { calculateTotals } from "@/lib/utils/invoice";
import { purchaseSchema, type PurchaseFormValues, type PurchaseItemFormValues } from "@/lib/validations/purchase";
import { useCreatePurchase } from "./hooks";
import { PurchaseItemRow } from "./purchase-item-row";
import { PurchaseSummary } from "./purchase-summary";

const STATUS_OPTIONS = [
  { value: "received", label: "Received (add stock now)" },
  { value: "ordered", label: "Ordered (awaiting delivery)" },
  { value: "draft", label: "Draft" },
];

const EMPTY_ITEM: PurchaseItemFormValues = {
  medicineId: "",
  medicineName: "",
  batchNumber: "",
  manufactureDate: "",
  expiryDate: "",
  quantity: Number.NaN,
  freeQuantity: 0,
  purchasePrice: Number.NaN,
  mrp: Number.NaN,
  discountPercent: 0,
  gstRate: 12,
};

const safe = (n: number) => (Number.isFinite(n) ? n : 0);

export function PurchaseForm() {
  const router = useRouter();
  const { data: supplierOptions = [] } = useSupplierOptions();
  const { data: medicines = [] } = useMedicines({ status: "active" });
  const create = useCreatePurchase();
  const form = useForm<PurchaseFormValues>({
    resolver: zodResolver(purchaseSchema),
    defaultValues: {
      supplierId: "",
      invoiceNumber: "",
      invoiceDate: format(new Date(), "yyyy-MM-dd"),
      status: "received",
      items: [EMPTY_ITEM],
      paidAmount: 0,
      notes: "",
    },
  });
  const { control, setValue, setError } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });
  const paidAmount = useWatch({ control, name: "paidAmount" });
  const status = useWatch({ control, name: "status" });
  const totals = calculateTotals(
    items.map((i) => ({ quantity: safe(i.quantity), unitPrice: safe(i.purchasePrice), discountPercent: safe(i.discountPercent), gstRate: safe(i.gstRate) })),
  );

  const onSubmit = (values: PurchaseFormValues) => {
    if (values.paidAmount > totals.grandTotal) {
      setError("paidAmount", { message: "Paid amount cannot exceed the grand total" });
      return;
    }
    create.mutate(values, { onSuccess: (purchase) => router.push(`/purchases/${purchase.id}`) });
  };

  const itemsError = form.formState.errors.items?.root?.message ?? form.formState.errors.items?.message;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <SectionCard title="Supplier & invoice">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <SelectField control={control} name="supplierId" label="Supplier" options={supplierOptions} placeholder="Select supplier" required />
          <TextField control={control} name="invoiceNumber" label="Supplier invoice no." required />
          <TextField control={control} name="invoiceDate" label="Invoice date" type="date" required />
          <SelectField control={control} name="status" label="Status" options={STATUS_OPTIONS} required />
        </div>
        {status === "received" && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm text-accent-foreground">
            <Info className="size-4 shrink-0" aria-hidden />
            Saving as received creates one inventory batch per item with its batch number, expiry and purchase price.
          </p>
        )}
      </SectionCard>

      <SectionCard
        title="Items"
        description="Each line becomes a separate batch. The same medicine may appear with different batches."
        action={
          <Button type="button" variant="outline" size="sm" onClick={() => append(EMPTY_ITEM)}>
            <Plus /> Add item
          </Button>
        }
      >
        <div className="space-y-4">
          {fields.map((field, index) => (
            <PurchaseItemRow
              key={field.id}
              index={index}
              control={control}
              setValue={setValue}
              medicines={medicines}
              onRemove={() => remove(index)}
              canRemove={fields.length > 1}
            />
          ))}
          {itemsError && <p role="alert" className="text-sm font-medium text-destructive">{itemsError}</p>}
        </div>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Payment & notes" className="lg:col-span-2">
          <div className="grid gap-4 md:grid-cols-2">
            <NumberField control={control} name="paidAmount" label="Amount paid (₹)" step="0.01" description="Leave 0 for credit purchase." />
            <TextareaField control={control} name="notes" label="Notes" placeholder="Delivery remarks, credit note references…" />
          </div>
        </SectionCard>
        <SectionCard title="Summary">
          <PurchaseSummary totals={totals} paidAmount={safe(paidAmount)} />
        </SectionCard>
      </div>

      <FormActions submitLabel="Save purchase" isSubmitting={create.isPending} />
    </form>
  );
}
