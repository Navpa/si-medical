import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { RecentTransaction } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { EmptyState } from "@/components/common/state-views";
import { LinkButton } from "@/components/common/link-button";
import { formatCurrency, formatRelative } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

export function RecentTransactions({ transactions }: { transactions: RecentTransaction[] }) {
  return (
    <SectionCard
      title="Recent Transactions"
      description="Latest sales and purchases"
      action={<LinkButton href="/sales" variant="ghost" size="sm">View all</LinkButton>}
    >
      {transactions.length === 0 ? (
        <EmptyState title="No transactions yet" />
      ) : (
        <ul className="divide-y">
          {transactions.map((t) => {
            const isSale = t.type === "sale";
            return (
              <li key={`${t.type}-${t.id}`}>
                <Link href={`/${isSale ? "sales" : "purchases"}/${t.id}`} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-3 hover:bg-muted/60">
                  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", isSale ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-900")}>
                    {isSale ? <ArrowDownLeft className="size-4" aria-hidden /> : <ArrowUpRight className="size-4" aria-hidden />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{t.party}</span>
                    <span className="block text-xs text-muted-foreground">
                      {t.reference} · {formatRelative(t.createdAt)}
                    </span>
                  </span>
                  <span className={cn("text-sm font-semibold", isSale ? "text-green-700" : "text-secondary")}>
                    {isSale ? "+" : "−"}
                    {formatCurrency(t.amount)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
