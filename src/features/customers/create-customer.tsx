"use client";

import { useRouter } from "next/navigation";
import { SectionCard } from "@/components/common/section-card";
import { CustomerForm } from "./customer-form";

export function CreateCustomer() {
  const router = useRouter();
  return (
    <SectionCard title="Customer details" description="Phone number must be unique; it is used to find customers at billing.">
      <CustomerForm onSaved={(c) => router.push(`/customers/${c.id}`)} />
    </SectionCard>
  );
}
