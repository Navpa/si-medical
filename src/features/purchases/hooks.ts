"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { PurchasePayload, PurchaseReturnPayload } from "@/types";
import { purchaseService } from "@/services/purchase.service";
import { queryKeys } from "@/lib/constants/query-keys";
import { useInvalidateStock } from "@/features/inventory/hooks";

export function usePurchases() {
  return useQuery({ queryKey: queryKeys.purchases, queryFn: () => purchaseService.list() });
}

export function usePurchase(id: string) {
  return useQuery({ queryKey: queryKeys.purchase(id), queryFn: () => purchaseService.get(id), enabled: Boolean(id) });
}

function useInvalidatePurchasing() {
  const queryClient = useQueryClient();
  const invalidateStock = useInvalidateStock();
  return () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.purchases });
    void queryClient.invalidateQueries({ queryKey: queryKeys.suppliers });
    invalidateStock();
  };
}

export function useCreatePurchase() {
  const invalidate = useInvalidatePurchasing();
  return useMutation({
    mutationFn: (payload: PurchasePayload) => purchaseService.create(payload),
    onSuccess: (purchase) => {
      invalidate();
      toast.success(
        purchase.status === "received"
          ? `${purchase.purchaseNumber} saved and stock added to inventory`
          : `${purchase.purchaseNumber} saved as ${purchase.status}`,
      );
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useReceivePurchase() {
  const invalidate = useInvalidatePurchasing();
  return useMutation({
    mutationFn: (id: string) => purchaseService.receive(id),
    onSuccess: (purchase) => {
      invalidate();
      toast.success(`${purchase.purchaseNumber} received and batches added to inventory`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function usePurchaseReturn() {
  const invalidate = useInvalidatePurchasing();
  return useMutation({
    mutationFn: (payload: PurchaseReturnPayload) => purchaseService.createReturn(payload),
    onSuccess: () => {
      invalidate();
      toast.success("Purchase return recorded and stock updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
