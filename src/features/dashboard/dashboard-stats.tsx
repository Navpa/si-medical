import { Boxes, CalendarClock, IndianRupee, PackageMinus, Pill, ShoppingCart } from "lucide-react";
import type { DashboardStats as Stats } from "@/types";
import { StatCard } from "@/components/common/stat-card";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export function DashboardStats({ stats }: { stats: Stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      <StatCard title="Total Medicines" value={formatNumber(stats.totalMedicines)} hint="Active catalog items" icon={Pill} tone="secondary" />
      <StatCard title="Total Stock Quantity" value={formatNumber(stats.totalStockQuantity)} hint="Sellable units, all batches" icon={Boxes} tone="info" />
      <StatCard title="Today's Sales" value={formatCurrency(stats.todaySales)} hint={`${stats.todaySalesCount} invoices`} icon={IndianRupee} tone="primary" />
      <StatCard title="Today's Purchases" value={formatCurrency(stats.todayPurchases)} hint={`${stats.todayPurchasesCount} purchase orders`} icon={ShoppingCart} tone="secondary" />
      <StatCard title="Low Stock Medicines" value={formatNumber(stats.lowStockCount)} hint="At or below minimum" icon={PackageMinus} tone="warning" />
      <StatCard title="Expiring Batches" value={formatNumber(stats.expiringCount)} hint="Within 60 days" icon={CalendarClock} tone="danger" />
    </div>
  );
}
