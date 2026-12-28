"use client";

import { PageHeader } from "@/components/common/page-header";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { MedicineForm } from "./medicine-form";
import { useMedicine } from "./hooks";

export function EditMedicine({ id }: { id: string }) {
  const { data, isLoading, error, refetch } = useMedicine(id);
  if (isLoading) return <PageSkeleton />;
  if (error || !data) return <ErrorState message={error?.message ?? "Medicine not found."} onRetry={() => void refetch()} />;
  return (
    <div className="space-y-6">
      <PageHeader title={`Edit ${data.name}`} description="Update catalog details, codes and default pricing." />
      <MedicineForm medicine={data} />
    </div>
  );
}
