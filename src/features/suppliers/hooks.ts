"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { SupplierPayload } from "@/types";
import { supplierService } from "@/services/supplier.service";
import { queryKeys } from "@/lib/constants/query-keys";

export function useSuppliers() {
  return useQuery({ queryKey: queryKeys.suppliers, queryFn: () => supplierService.list() });
}

export function useSupplier(id: string) {
  return useQuery({ queryKey: queryKeys.supplier(id), queryFn: () => supplierService.get(id), enabled: Boolean(id) });
}

export function useSupplierPurchases(id: string) {
  return useQuery({ queryKey: [...queryKeys.supplier(id), "purchases"], queryFn: () => supplierService.getPurchases(id), enabled: Boolean(id) });
}

export function useSupplierOptions(activeOnly = true) {
  return useQuery({
    queryKey: queryKeys.suppliers,
    queryFn: () => supplierService.list(),
    select: (suppliers) =>
      suppliers.filter((s) => !activeOnly || s.status === "active").map((s) => ({ value: s.id, label: s.name })),
  });
}

export function useSaveSupplier(id?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SupplierPayload) => (id ? supplierService.update(id, payload) : supplierService.create(payload)),
    onSuccess: (supplier) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.suppliers });
      toast.success(id ? `${supplier.name} updated` : `${supplier.name} added`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useDeleteSupplier() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => supplierService.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.suppliers });
      toast.success("Supplier deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
