"use client";

import { useRouter } from "next/navigation";
import { SupplierForm } from "./supplier-form";

export function CreateSupplier() {
  const router = useRouter();
  return <SupplierForm onSaved={(supplier) => router.push(`/suppliers/${supplier.id}`)} />;
}
