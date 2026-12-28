"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { CustomerPayload } from "@/types";
import { customerService } from "@/services/customer.service";
import { queryKeys } from "@/lib/constants/query-keys";

export function useCustomers() {
  return useQuery({ queryKey: queryKeys.customers, queryFn: () => customerService.list() });
}

export function useCustomer(id: string) {
  return useQuery({ queryKey: queryKeys.customer(id), queryFn: () => customerService.get(id) });
}

export function useCustomerSales(id: string) {
  return useQuery({ queryKey: [...queryKeys.customer(id), "sales"], queryFn: () => customerService.getSales(id) });
}

export function useSaveCustomer(id?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CustomerPayload) => (id ? customerService.update(id, payload) : customerService.create(payload)),
    onSuccess: (customer) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.customers });
      toast.success(id ? `${customer.name} updated` : `${customer.name} added`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => customerService.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.customers });
      toast.success("Customer deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
