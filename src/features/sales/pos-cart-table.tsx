"use client";

import { ShoppingCart } from "lucide-react";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/common/state-views";
import { SectionCard } from "@/components/common/section-card";
import { useCartStore } from "@/store/cart-store";
import { PosCartRow } from "./pos-cart-row";

export function PosCartTable() {
  const items = useCartStore((s) => s.items);
  return (
    <SectionCard title="Cart" description="Batches are auto-selected by FEFO (first expiry, first out)." contentClassName="px-0">
      {items.length === 0 ? (
        <EmptyState icon={ShoppingCart} title="Cart is empty" description="Search or scan a medicine to start billing." />
      ) : (
        <Table>
          <TableHeader className="bg-muted/60">
            <TableRow>
              <TableHead>Medicine</TableHead>
              <TableHead>Batch</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Disc %</TableHead>
              <TableHead>GST</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead><span className="sr-only">Remove</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <PosCartRow key={item.batchId} item={item} />
            ))}
          </TableBody>
        </Table>
      )}
    </SectionCard>
  );
}
