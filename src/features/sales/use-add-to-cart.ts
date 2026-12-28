"use client";

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Medicine } from "@/types";
import { inventoryService } from "@/services/inventory.service";
import { queryKeys } from "@/lib/constants/query-keys";
import { useCartStore } from "@/store/cart-store";

/** Adds a medicine to the cart using the FEFO (earliest-expiry) sellable batch. */
export function useAddToCart() {
  const queryClient = useQueryClient();
  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);

  return async (medicine: Medicine) => {
    try {
      const batches = await queryClient.fetchQuery({
        queryKey: [...queryKeys.batches, "fefo", medicine.id],
        queryFn: () => inventoryService.getFefoBatches(medicine.id),
        staleTime: 0,
      });
      // Prefer the earliest batch that still has room after what is already in the cart.
      const batch = batches.find((b) => {
        const inCart = items.find((i) => i.batchId === b.id);
        return !inCart || inCart.quantity < b.quantity;
      });
      if (!batch) {
        toast.error(`${medicine.name} has no sellable (non-expired) stock left.`);
        return;
      }
      const result = addItem(medicine, batch);
      if (!result.ok) toast.error(result.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load batches.");
    }
  };
}
