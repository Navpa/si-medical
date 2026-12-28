"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { SalePayload, SaleReturnPayload } from "@/types";
import { salesService } from "@/services/sales.service";
import { settingsService } from "@/services/settings.service";
import { useInvalidateStock } from "@/features/inventory/hooks";
import { queryKeys } from "@/lib/constants/query-keys";

export function useSales() {
  return useQuery({ queryKey: queryKeys.sales, queryFn: () => salesService.list() });
}

export function useSale(id: string) {
  return useQuery({ queryKey: queryKeys.sale(id), queryFn: () => salesService.get(id) });
}

export function useInvoiceSettings() {
  return useQuery({
    queryKey: [...queryKeys.settings, "invoice"],
    queryFn: async () => {
      const [store, tax] = await Promise.all([settingsService.getStore(), settingsService.getTax()]);
      return { store, tax };
    },
  });
}

function useInvalidateSales() {
  const queryClient = useQueryClient();
  const invalidateStock = useInvalidateStock();
  return () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.sales });
    void queryClient.invalidateQueries({ queryKey: queryKeys.customers });
    invalidateStock();
  };
}

export function useCreateSale() {
  const invalidate = useInvalidateSales();
  return useMutation({
    mutationFn: (payload: SalePayload) => salesService.create(payload),
    onSuccess: (sale) => {
      invalidate();
      toast.success(`Sale completed · ${sale.invoiceNumber}`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useSaleReturn() {
  const invalidate = useInvalidateSales();
  return useMutation({
    mutationFn: (payload: SaleReturnPayload) => salesService.createReturn(payload),
    onSuccess: () => {
      invalidate();
      toast.success("Sales return processed and stock restored");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
