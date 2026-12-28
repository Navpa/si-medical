"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import type { Medicine } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { FormActions } from "@/components/forms/form-actions";
import { NumberField, SelectField, SwitchField, TextField, TextareaField } from "@/components/forms/form-fields";
import { DOSAGE_FORMS, GST_RATES, STATUS_OPTIONS } from "@/lib/constants/options";
import { medicineSchema, type MedicineFormValues } from "@/lib/validations/medicine";
import { useCategoryOptions, useSaveMedicine } from "./hooks";

const EMPTY: MedicineFormValues = {
  name: "",
  genericName: "",
  categoryId: "",
  manufacturer: "",
  dosageForm: "tablet",
  strength: "",
  packSize: "Strip of 10",
  sku: "",
  barcode: "",
  hsnCode: "3004",
  mrp: Number.NaN,
  purchasePrice: Number.NaN,
  gstRate: 12,
  minStockQuantity: 20,
  requiresPrescription: false,
  description: "",
  status: "active",
};

function toFormValues(medicine: Medicine): MedicineFormValues {
  const { id: _id, categoryName: _c, totalStock: _t, createdAt: _ca, updatedAt: _u, ...values } = medicine;
  void [_id, _c, _t, _ca, _u];
  return values;
}

export function MedicineForm({ medicine }: { medicine?: Medicine }) {
  const router = useRouter();
  const { data: categoryOptions = [] } = useCategoryOptions();
  const save = useSaveMedicine(medicine?.id);
  const form = useForm<MedicineFormValues>({
    resolver: zodResolver(medicineSchema),
    defaultValues: medicine ? toFormValues(medicine) : EMPTY,
  });
  const { control } = form;

  const onSubmit = (values: MedicineFormValues) =>
    save.mutate(values, { onSuccess: (saved) => router.push(`/medicines/${saved.id}`) });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <SectionCard title="Basic information" description="How the medicine appears in the catalog and on invoices.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <TextField control={control} name="name" label="Brand name" placeholder="e.g. Dolo 650" required />
          <TextField control={control} name="genericName" label="Generic name" placeholder="e.g. Paracetamol" required />
          <SelectField control={control} name="categoryId" label="Category" options={categoryOptions} placeholder="Select category" required />
          <TextField control={control} name="manufacturer" label="Manufacturer" placeholder="e.g. Micro Labs" required />
          <SelectField control={control} name="dosageForm" label="Dosage form" options={DOSAGE_FORMS} required />
          <TextField control={control} name="strength" label="Strength" placeholder="e.g. 650 mg" required />
          <TextField control={control} name="packSize" label="Pack size" placeholder="e.g. Strip of 10" required />
          <SelectField control={control} name="status" label="Status" options={STATUS_OPTIONS} required />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <TextareaField control={control} name="description" label="Description / notes" placeholder="Usage notes, storage instructions…" />
          <SwitchField control={control} name="requiresPrescription" label="Prescription required (Schedule H)" description="Billing will prompt for a prescription number." />
        </div>
      </SectionCard>

      <SectionCard title="Identification" description="Codes used for search, barcode scanning and GST returns.">
        <div className="grid gap-4 md:grid-cols-3">
          <TextField control={control} name="sku" label="SKU" placeholder="SKU-0001" required />
          <TextField control={control} name="barcode" label="Barcode (EAN/UPC)" placeholder="8901234567890" />
          <TextField control={control} name="hsnCode" label="HSN code" placeholder="3004" required />
        </div>
      </SectionCard>

      <SectionCard title="Pricing & stock" description="Default prices. Each purchase batch can carry its own purchase price and MRP.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <NumberField control={control} name="mrp" label="MRP (₹)" step="0.01" required />
          <NumberField control={control} name="purchasePrice" label="Purchase price (₹)" step="0.01" required />
          <SelectField control={control} name="gstRate" label="GST rate" options={GST_RATES} numeric required />
          <NumberField control={control} name="minStockQuantity" label="Minimum stock quantity" description="Low-stock alert threshold." required />
        </div>
      </SectionCard>

      <FormActions submitLabel={medicine ? "Save changes" : "Add medicine"} isSubmitting={save.isPending} />
    </form>
  );
}
