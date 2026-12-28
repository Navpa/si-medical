"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TableCell, TableRow } from "@/components/ui/table";
import { AppSelect } from "@/components/forms/app-select";
import { StatusBadge } from "@/components/common/status-badge";
import { useFefoBatches } from "@/features/inventory/hooks";
import { useCartStore, type CartItem } from "@/store/cart-store";
import { calculateLine } from "@/lib/utils/invoice";
import { formatCurrency, formatDate } from "@/lib/utils/format";

export function PosCartRow({ item }: { item: CartItem }) {
  const { data: batches = [] } = useFefoBatches(item.medicineId);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const updateDiscount = useCartStore((s) => s.updateDiscount);
  const changeBatch = useCartStore((s) => s.changeBatch);
  const removeItem = useCartStore((s) => s.removeItem);
  const line = calculateLine({ quantity: item.quantity, unitPrice: item.mrp, discountPercent: item.discountPercent, gstRate: item.gstRate });

  // Batches already used by other lines are excluded to keep one line per batch.
  const batchOptions = (batches.length ? batches : [])
    .filter((b) => b.id === item.batchId || !items.some((i) => i.batchId === b.id))
    .map((b) => ({ value: b.id, label: `${b.batchNumber} · exp ${formatDate(b.expiryDate, "MMM yy")} · ${b.quantity}` }));
  if (!batchOptions.some((o) => o.value === item.batchId)) {
    batchOptions.unshift({ value: item.batchId, label: `${item.batchNumber} · exp ${formatDate(item.expiryDate, "MMM yy")}` });
  }

  return (
    <TableRow>
      <TableCell className="min-w-40">
        <p className="flex items-center gap-1.5 font-medium text-secondary">
          {item.medicineName}
          {item.requiresPrescription && <StatusBadge tone="info" label="Rx" />}
        </p>
        <p className="text-xs text-muted-foreground">{formatCurrency(item.mrp)} · {item.available} available</p>
      </TableCell>
      <TableCell className="min-w-52">
        <AppSelect
          aria-label={`Batch for ${item.medicineName}`}
          className="h-8 text-xs"
          value={item.batchId}
          options={batchOptions}
          onValueChange={(id) => {
            const batch = batches.find((b) => b.id === id);
            if (batch) changeBatch(item.batchId, batch);
          }}
        />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon-sm" aria-label="Decrease quantity" onClick={() => updateQuantity(item.batchId, item.quantity - 1)} disabled={item.quantity <= 1}>
            <Minus />
          </Button>
          <Input
            type="number"
            aria-label={`Quantity of ${item.medicineName}`}
            className="h-7 w-14 text-center"
            min={1}
            max={item.available}
            value={item.quantity}
            onChange={(e) => updateQuantity(item.batchId, Number(e.target.value) || 1)}
          />
          <Button variant="outline" size="icon-sm" aria-label="Increase quantity" onClick={() => updateQuantity(item.batchId, item.quantity + 1)} disabled={item.quantity >= item.available}>
            <Plus />
          </Button>
        </div>
      </TableCell>
      <TableCell>
        <Input
          type="number"
          aria-label={`Discount for ${item.medicineName}`}
          className="h-7 w-16"
          min={0}
          max={100}
          value={item.discountPercent}
          onChange={(e) => updateDiscount(item.batchId, Number(e.target.value) || 0)}
        />
      </TableCell>
      <TableCell className="text-muted-foreground">{item.gstRate}%</TableCell>
      <TableCell className="text-right font-medium">{formatCurrency(line.total)}</TableCell>
      <TableCell>
        <Button variant="ghost" size="icon-sm" aria-label={`Remove ${item.medicineName}`} onClick={() => removeItem(item.batchId)}>
          <Trash2 className="text-destructive" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
