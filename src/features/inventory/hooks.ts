"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { StockAdjustmentPayload } from "@/types";
import { inventoryService } from "@/services/inventory.service";
import { queryKeys } from "@/lib/constants/query-keys";

export function useStockSummary() {
  return useQuery({ queryKey: queryKeys.stock, queryFn: () => inventoryService.getStock() });
}

export function useBatches(medicineId?: string) {
  return useQuery({
    queryKey: medicineId ? queryKeys.medicineBatches(medicineId) : queryKeys.batches,
    queryFn: () => inventoryService.getBatches(medicineId),
  });
}

export function useFefoBatches(medicineId: string | undefined) {
  return useQuery({
    queryKey: [...queryKeys.batches, "fefo", medicineId],
    queryFn: () => inventoryService.getFefoBatches(medicineId ?? ""),
    enabled: Boolean(medicineId),
  });
}

export function useStockTransactions(medicineId?: string) {
  return useQuery({
    queryKey: [...queryKeys.stockTransactions, medicineId ?? "all"],
    queryFn: () => inventoryService.getTransactions(medicineId),
  });
}

/** Invalidates every query whose numbers change when stock moves. */
export function useInvalidateStock() {
  const queryClient = useQueryClient();
  return () => {
    for (const key of [["inventory"], queryKeys.medicines, queryKeys.dashboard, queryKeys.notifications, queryKeys.reports]) {
      void queryClient.invalidateQueries({ queryKey: key });
    }
  };
}

export function useAdjustStock() {
  const invalidate = useInvalidateStock();
  return useMutation({
    mutationFn: (payload: StockAdjustmentPayload) => inventoryService.adjustStock(payload),
    onSuccess: (transaction) => {
      invalidate();
      toast.success(`Stock adjusted. New batch balance: ${transaction.balanceAfter}`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
