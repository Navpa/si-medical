import type { Metadata } from "next";
import { CustomerDetails } from "@/features/customers/customer-details";

export const metadata: Metadata = { title: "Customer details" };

export default async function CustomerDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerDetails id={id} />;
}
