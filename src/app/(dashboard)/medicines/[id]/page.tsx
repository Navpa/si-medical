import type { Metadata } from "next";
import { MedicineDetails } from "@/features/medicines/medicine-details";

export const metadata: Metadata = { title: "Medicine details" };

export default async function MedicineDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MedicineDetails id={id} />;
}
