"use client";

import { useState } from "react";
import { FileSpreadsheet, FileText } from "lucide-react";
import type { ReportRange } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { AppSelect } from "@/components/forms/app-select";
import { reportRangeSchema } from "@/lib/validations/report";

interface ReportToolbarProps {
  range?: ReportRange;
  onRangeChange?: (range: ReportRange) => void;
  onExportCsv: () => void;
  onExportExcel: () => void;
  exportDisabled?: boolean;
}

const PERIODS = [
  { value: "monthly", label: "Monthly" },
  { value: "daily", label: "Daily" },
];

export function ReportToolbar({ range, onRangeChange, onExportCsv, onExportExcel, exportDisabled }: ReportToolbarProps) {
  const [error, setError] = useState<string | null>(null);

  const update = (patch: Partial<ReportRange>) => {
    if (!range || !onRangeChange) return;
    const next = { ...range, ...patch };
    const result = reportRangeSchema.safeParse(next);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid range");
      return;
    }
    setError(null);
    onRangeChange(next);
  };

  return (
    <Card className="no-print shadow-sm">
      <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {range ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="report-from">From</Label>
              <Input id="report-from" type="date" value={range.from} max={range.to} onChange={(e) => update({ from: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-to">To</Label>
              <Input id="report-to" type="date" value={range.to} min={range.from} onChange={(e) => update({ to: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-period">Group by</Label>
              <AppSelect id="report-period" value={range.period} options={PERIODS} onValueChange={(v) => update({ period: v === "daily" ? "daily" : "monthly" })} />
            </div>
            {error && <p role="alert" className="text-xs font-medium text-destructive sm:col-span-3">{error}</p>}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Snapshot of current stock across all batches.</p>
        )}
        <div className="flex gap-2">
          <Button variant="outline" onClick={onExportCsv} disabled={exportDisabled}>
            <FileText /> Export CSV
          </Button>
          <Button variant="outline" onClick={onExportExcel} disabled={exportDisabled}>
            <FileSpreadsheet /> Export Excel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
