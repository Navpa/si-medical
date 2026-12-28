"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/tables/data-table";
import { DataTableColumnHeader } from "@/components/tables/data-table-column-header";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export interface ReportColumn<T> {
  key: keyof T & string;
  label: string;
  format?: "currency" | "number" | "text";
}

/** Builds simple sortable columns for flat report rows. */
export function buildReportColumns<T>(columns: ReportColumn<T>[]): ColumnDef<T>[] {
  return columns.map((column) => ({
    accessorKey: column.key,
    meta: { label: column.label, className: column.format && column.format !== "text" ? "text-right" : undefined },
    header: ({ column: c }) => <DataTableColumnHeader column={c} title={column.label} />,
    cell: ({ getValue }) => {
      const value = getValue<string | number>();
      if (column.format === "currency") return formatCurrency(Number(value));
      if (column.format === "number") return formatNumber(Number(value));
      return <span className="font-medium text-secondary">{String(value)}</span>;
    },
  }));
}

interface ReportTableProps<T> {
  columns: ReportColumn<T>[];
  data: T[] | undefined;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
}

export function ReportTable<T>({ columns, data, isLoading, error, onRetry }: ReportTableProps<T>) {
  return (
    <DataTable
      columns={buildReportColumns(columns)}
      data={data}
      isLoading={isLoading}
      error={error}
      onRetry={onRetry}
      searchPlaceholder="Search period…"
      emptyTitle="No records in this range"
      emptyDescription="Widen the date range to see more data."
    />
  );
}

export function toExportColumns<T>(columns: ReportColumn<T>[]) {
  return columns.map((c) => ({
    header: c.label,
    value: (row: T) => {
      const value: unknown = row[c.key];
      return typeof value === "number" ? value : String(value);
    },
  }));
}
