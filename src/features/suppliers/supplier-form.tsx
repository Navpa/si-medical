"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Supplier } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { FormActions } from "@/components/forms/form-actions";
import { AddressFields } from "@/components/forms/address-fields";
import { NumberField, SelectField, TextField } from "@/components/forms/form-fields";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { supplierSchema, type SupplierFormValues } from "@/lib/validations/supplier";
import { useSaveSupplier } from "./hooks";

const EMPTY: SupplierFormValues = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  gstin: "",
  drugLicenseNumber: "",
  address: { line1: "", city: "", state: "", pincode: "" },
  paymentTermsDays: 30,
  status: "active",
};

function toFormValues(supplier: Supplier): SupplierFormValues {
  const { name, contactPerson, phone, email, gstin, drugLicenseNumber, address, paymentTermsDays, status } = supplier;
  return { name, contactPerson, phone, email, gstin, drugLicenseNumber, address: { ...address }, paymentTermsDays, status };
}

interface SupplierFormProps {
  supplier?: Supplier;
  onSaved: (supplier: Supplier) => void;
  onCancel?: () => void;
}

export function SupplierForm({ supplier, onSaved, onCancel }: SupplierFormProps) {
  const save = useSaveSupplier(supplier?.id);
  const form = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues: supplier ? toFormValues(supplier) : EMPTY,
  });
  const { control } = form;

  return (
    <form onSubmit={form.handleSubmit((values) => save.mutate(values, { onSuccess: onSaved }))} className="space-y-6" noValidate>
      <SectionCard title="Supplier details">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <TextField control={control} name="name" label="Supplier name" required />
          <TextField control={control} name="contactPerson" label="Contact person" required />
          <TextField control={control} name="phone" label="Mobile number" type="tel" placeholder="9876543210" required />
          <TextField control={control} name="email" label="Email" type="email" required />
          <TextField control={control} name="gstin" label="GSTIN" placeholder="27ABCDE1234F1Z5" />
          <TextField control={control} name="drugLicenseNumber" label="Drug license no." required />
          <NumberField control={control} name="paymentTermsDays" label="Payment terms (days)" required />
          <SelectField control={control} name="status" label="Status" options={STATUS_OPTIONS} required />
        </div>
      </SectionCard>
      <SectionCard title="Address">
        <AddressFields control={control} prefix="address" />
      </SectionCard>
      <FormActions submitLabel={supplier ? "Save changes" : "Add supplier"} isSubmitting={save.isPending} onCancel={onCancel} />
    </form>
  );
}
