"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Info } from "lucide-react";
import type { Batch } from "@/types";
import { DataTable } from "@/components/tables/data-table";
import { getExpiryStatus } from "@/lib/utils/expiry";
import { getBatchColumns } from "./batch-columns";
import { useBatches } from "./hooks";

const EXPIRY_OPTIONS = [
  { value: "expired", label: "Expired" },
  { value: "critical", label: "≤ 30 days" },
  { value: "warning", label: "31–60 days" },
  { value: "good", label: "Good" },
];

export function BatchList() {
  const { data, isLoading, error, refetch } = useBatches();
  const columns = useMemo<ColumnDef<Batch>[]>(
    () => [
      ...getBatchColumns(),
      { id: "expiryStatus", accessorFn: (b) => getExpiryStatus(b.expiryDate), enableHiding: false, header: () => null, cell: () => null },
    ],
    [],
  );
  return (
    <div className="space-y-4">
      <div className="flex gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-800">
        <Info className="size-5 shrink-0" aria-hidden />
        <p>
          Batches are listed by expiry date. Billing follows <strong>FEFO (First Expiry, First Out)</strong>: the
          non-expired batch with the nearest expiry is dispensed first, minimising expiry losses.
        </p>
      </div>
      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refetch()}
        searchPlaceholder="Search medicine, batch, supplier…"
        filters={[{ columnId: "expiryStatus", label: "Expiry statuses", options: EXPIRY_OPTIONS }]}
        initialHidden={{ expiryStatus: false, manufactureDate: false }}
        pageSize={20}
        emptyTitle="No batches found"
      />
    </div>
  );
}
