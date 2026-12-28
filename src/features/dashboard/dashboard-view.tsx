"use client";

import { AreaChartCard } from "@/components/charts/area-chart-card";
import { BarChartCard } from "@/components/charts/bar-chart-card";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { AlertsPanel } from "./alerts-panel";
import { DashboardStats } from "./dashboard-stats";
import { RecentTransactions } from "./recent-transactions";
import { TopSelling } from "./top-selling";
import { useDashboard } from "./hooks";

export function DashboardView() {
  const { data, isLoading, error, refetch } = useDashboard();
  if (isLoading) return <PageSkeleton />;
  if (error || !data) return <ErrorState message={error?.message} onRetry={() => void refetch()} />;

  return (
    <div className="space-y-6">
      <DashboardStats stats={data.stats} />
      <div className="grid gap-6 xl:grid-cols-2">
        <AreaChartCard
          title="Monthly Sales"
          description="Revenue over the last 6 months"
          data={data.monthlySales}
          xKey="month"
          series={[{ key: "amount", label: "Sales", color: "var(--chart-1)" }]}
          valueFormat="currency"
        />
        <BarChartCard
          title="Monthly Purchases"
          description="Purchase spend over the last 6 months"
          data={data.monthlyPurchases}
          xKey="month"
          series={[{ key: "amount", label: "Purchases", color: "var(--chart-2)" }]}
          valueFormat="currency"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-3">
        <RecentTransactions transactions={data.recentTransactions} />
        <TopSelling items={data.topSelling} />
        <AlertsPanel />
      </div>
    </div>
  );
}
