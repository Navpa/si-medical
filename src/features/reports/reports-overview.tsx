"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Boxes, IndianRupee, ShoppingCart, TrendingUp, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/common/stat-card";
import { formatCurrency } from "@/lib/utils/format";
import { sumBy, useInventoryReport, useProfitLossReport, usePurchaseReport, useReportRange, useSalesReport } from "./hooks";

const REPORTS = [
  { href: "/reports/sales", title: "Sales report", description: "Daily and monthly sales, discounts, GST and returns.", icon: BarChart3 },
  { href: "/reports/purchases", title: "Purchase report", description: "Purchase value, orders and input GST by period.", icon: ShoppingCart },
  { href: "/reports/inventory", title: "Inventory report", description: "Current stock, batch counts and stock valuation.", icon: Boxes },
  { href: "/reports/profit-loss", title: "Profit & loss", description: "Revenue, cost of goods, expiry losses and net profit.", icon: TrendingUp },
];

export function ReportsOverview() {
  const [range] = useReportRange();
  const sales = useSalesReport(range);
  const purchases = usePurchaseReport(range);
  const inventory = useInventoryReport();
  const pl = useProfitLossReport(range);
  const loading = (value: number, isLoading: boolean) => (isLoading ? "…" : formatCurrency(value));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Net sales (6 months)" value={loading(sumBy(sales.data, (r) => r.netSales), sales.isLoading)} icon={IndianRupee} />
        <StatCard title="Purchases (6 months)" value={loading(sumBy(purchases.data, (r) => r.total), purchases.isLoading)} icon={ShoppingCart} tone="secondary" />
        <StatCard title="Stock value (cost)" value={loading(sumBy(inventory.data, (r) => r.purchaseValue), inventory.isLoading)} icon={Boxes} tone="info" />
        <StatCard title="Net profit (6 months)" value={loading(sumBy(pl.data, (r) => r.netProfit), pl.isLoading)} icon={Wallet} tone="primary" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {REPORTS.map(({ href, title, description, icon: Icon }) => (
          <Link key={href} href={href} className="group rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            <Card className="h-full shadow-sm transition-shadow group-hover:shadow-md">
              <CardContent className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="flex-1 space-y-1">
                  <p className="font-semibold text-secondary">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
