import type { Metadata } from "next";
import { SupplierDetails } from "@/features/suppliers/supplier-details";

export const metadata: Metadata = { title: "Supplier details" };

export default async function SupplierDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SupplierDetails id={id} />;
}
