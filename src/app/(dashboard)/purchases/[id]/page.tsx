import type { Metadata } from "next";
import { PurchaseDetails } from "@/features/purchases/purchase-details";

export const metadata: Metadata = { title: "Purchase details" };

export default async function PurchaseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PurchaseDetails id={id} />;
}
