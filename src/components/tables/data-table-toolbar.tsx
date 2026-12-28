"use client";

import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { Columns3, Search, X } from "lucide-react";
import type { SelectOption } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AppSelect } from "@/components/forms/app-select";

export interface DataTableFilter {
  columnId: string;
  label: string;
  options: SelectOption[];
}

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchPlaceholder: string;
  filters?: DataTableFilter[];
  actions?: ReactNode;
}

const ALL = "__all__";

export function DataTableToolbar<TData>({ table, searchPlaceholder, filters = [], actions }: DataTableToolbarProps<TData>) {
  const globalFilter = (table.getState().globalFilter as string | undefined) ?? "";
  const isFiltered = globalFilter.length > 0 || table.getState().columnFilters.length > 0;

  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={globalFilter}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-9 pl-8"
          />
        </div>
        {filters.map((filter) => {
          const column = table.getColumn(filter.columnId);
          if (!column) return null;
          return (
            <AppSelect
              key={filter.columnId}
              aria-label={filter.label}
              className="h-9 sm:w-44"
              value={(column.getFilterValue() as string | undefined) ?? ALL}
              onValueChange={(value) => column.setFilterValue(value === ALL ? undefined : value)}
              options={[{ value: ALL, label: `All ${filter.label.toLowerCase()}` }, ...filter.options]}
            />
          );
        })}
        {isFiltered && (
          <Button
            variant="ghost"
            className="h-9"
            onClick={() => {
              table.setGlobalFilter("");
              table.resetColumnFilters();
            }}
          >
            Reset <X />
          </Button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" className="h-9" />}>
            <Columns3 /> Columns
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(value)}
                  >
                    {typeof column.columnDef.meta?.label === "string" ? column.columnDef.meta.label : column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
