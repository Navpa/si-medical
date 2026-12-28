"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Customer } from "@/types";
import { FormActions } from "@/components/forms/form-actions";
import { SelectField, TextField } from "@/components/forms/form-fields";
import { INDIAN_STATES } from "@/lib/constants/options";
import { customerSchema, type CustomerFormValues } from "@/lib/validations/customer";
import { useSaveCustomer } from "./hooks";

const STATE_OPTIONS = INDIAN_STATES.map((s) => ({ value: s, label: s }));

function toValues(customer?: Customer): CustomerFormValues {
  return {
    name: customer?.name ?? "",
    phone: customer?.phone ?? "",
    email: customer?.email ?? "",
    address: customer?.address ?? { line1: "", city: "", state: "Maharashtra", pincode: "" },
    dateOfBirth: customer?.dateOfBirth ?? "",
  };
}

interface CustomerFormProps {
  customer?: Customer;
  onSaved: (customer: Customer) => void;
  onCancel?: () => void;
}

export function CustomerForm({ customer, onSaved, onCancel }: CustomerFormProps) {
  const save = useSaveCustomer(customer?.id);
  const form = useForm<CustomerFormValues>({ resolver: zodResolver(customerSchema), defaultValues: toValues(customer) });
  const { control } = form;

  const onSubmit = (values: CustomerFormValues) =>
    save.mutate({ ...values, dateOfBirth: values.dateOfBirth || undefined }, { onSuccess: onSaved });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <TextField control={control} name="name" label="Full name" required />
        <TextField control={control} name="phone" label="Mobile number" type="tel" placeholder="9876543210" required />
        <TextField control={control} name="email" label="Email" type="email" placeholder="Optional" />
        <TextField control={control} name="dateOfBirth" label="Date of birth" type="date" />
        <TextField control={control} name="address.line1" label="Address" className="md:col-span-2" required />
        <TextField control={control} name="address.city" label="City" required />
        <SelectField control={control} name="address.state" label="State" options={STATE_OPTIONS} required />
        <TextField control={control} name="address.pincode" label="PIN code" required />
      </div>
      <FormActions submitLabel={customer ? "Save changes" : "Add customer"} isSubmitting={save.isPending} onCancel={onCancel} />
    </form>
  );
}
