import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { StockTransactionTable } from "@/features/inventory/stock-transaction-table";

export const metadata: Metadata = { title: "Stock Transactions" };

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader title="Stock Transactions" description="Complete stock movement history across all batches." />
      <StockTransactionTable />
    </div>
  );
}
