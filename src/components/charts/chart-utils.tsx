import type { ReactNode } from "react";
import { BarChart3 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionCard } from "@/components/common/section-card";
import { EmptyState } from "@/components/common/state-views";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import type { ChartValueFormat } from "./chart-types";

const compact = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });

export function formatAxis(value: number, format: ChartValueFormat): string {
  return format === "currency" ? `₹${compact.format(value)}` : compact.format(value);
}

export function formatTooltip(value: number, format: ChartValueFormat): string {
  return format === "currency" ? formatCurrency(value) : formatNumber(value);
}

interface ChartShellProps {
  title: string;
  description?: string;
  height: number;
  isLoading?: boolean;
  isEmpty: boolean;
  children: ReactNode;
}

export function ChartShell({ title, description, height, isLoading, isEmpty, children }: ChartShellProps) {
  return (
    <SectionCard title={title} description={description}>
      {isLoading ? (
        <Skeleton className="w-full rounded-lg" style={{ height }} />
      ) : isEmpty ? (
        <div style={{ minHeight: height }} className="flex items-center justify-center">
          <EmptyState icon={BarChart3} title="No data for this period" />
        </div>
      ) : (
        <div style={{ height }} className="w-full">
          {children}
        </div>
      )}
    </SectionCard>
  );
}

export const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid var(--border)",
  fontSize: 12,
  boxShadow: "0 4px 12px rgb(15 23 42 / 0.08)",
};
