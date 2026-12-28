"use client";

import { useState, type ReactNode } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
  type Table as TanStackTable,
  type VisibilityState,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, ErrorState } from "@/components/common/state-views";
import { cn } from "@/lib/utils";
import { createSelectColumn } from "./select-column";
import { DataTablePagination } from "./data-table-pagination";
import { DataTableToolbar, type DataTableFilter } from "./data-table-toolbar";

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[] | undefined;
  isLoading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
  searchPlaceholder?: string;
  filters?: DataTableFilter[];
  toolbarActions?: ReactNode;
  enableRowSelection?: boolean;
  /** Renders above the table when rows are selected (bulk actions). */
  selectionActions?: (table: TanStackTable<TData>) => ReactNode;
  onRowClick?: (row: TData) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  initialSorting?: SortingState;
  initialHidden?: VisibilityState;
  pageSize?: number;
  hideToolbar?: boolean;
}

export function DataTable<TData>({
  columns,
  data,
  isLoading = false,
  error,
  onRetry,
  searchPlaceholder = "Search…",
  filters,
  toolbarActions,
  enableRowSelection = false,
  selectionActions,
  onRowClick,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filters.",
  emptyAction,
  initialSorting = [],
  initialHidden = {},
  pageSize = 10,
  hideToolbar = false,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(initialHidden);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const allColumns = enableRowSelection ? [createSelectColumn<TData>(), ...columns] : columns;

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table is the documented table engine here.
  const table = useReactTable({
    data: data ?? [],
    columns: allColumns,
    state: { sorting, columnFilters, columnVisibility, rowSelection, globalFilter },
    defaultColumn: { filterFn: "equalsString" },
    globalFilterFn: "includesString",
    enableRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });

  const visibleColumnCount = table.getVisibleLeafColumns().length;
  const rows = table.getRowModel().rows;
  const hasSelection = table.getFilteredSelectedRowModel().rows.length > 0;

  return (
    <div className="space-y-4">
      {!hideToolbar && (
        <DataTableToolbar table={table} searchPlaceholder={searchPlaceholder} filters={filters} actions={toolbarActions} />
      )}
      {hasSelection && selectionActions && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-primary/20 bg-accent px-3 py-2 text-sm">
          {selectionActions(table)}
        </div>
      )}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        {error ? (
          <ErrorState message={error.message} onRetry={onRetry} />
        ) : (
          <Table>
            <TableHeader className="bg-muted/60">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={cn("h-10 text-xs font-semibold tracking-wide text-muted-foreground uppercase", header.column.columnDef.meta?.className)}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 6 }, (_, index) => (
                  <TableRow key={index}>
                    {Array.from({ length: visibleColumnCount }, (_, cell) => (
                      <TableCell key={cell}>
                        <Skeleton className="h-5 w-full max-w-40" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : rows.length === 0 ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={visibleColumnCount}>
                    <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                    onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                    className={cn(onRowClick && "cursor-pointer")}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className={cn("py-3", cell.column.columnDef.meta?.className)}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>
      {!error && <DataTablePagination table={table} />}
    </div>
  );
}
