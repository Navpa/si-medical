"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { MedicineFilters, MedicinePayload } from "@/types";
import { medicineService } from "@/services/medicine.service";
import { categoryService } from "@/services/category.service";
import { queryKeys } from "@/lib/constants/query-keys";

export function useMedicines(filters: MedicineFilters = {}) {
  return useQuery({ queryKey: [...queryKeys.medicines, filters], queryFn: () => medicineService.list(filters) });
}

export function useMedicine(id: string) {
  return useQuery({ queryKey: queryKeys.medicine(id), queryFn: () => medicineService.get(id), enabled: Boolean(id) });
}

export function useCategoryOptions() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: () => categoryService.list(),
    select: (categories) => categories.map((c) => ({ value: c.id, label: c.name })),
  });
}

function useInvalidateCatalog() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.medicines });
    void queryClient.invalidateQueries({ queryKey: queryKeys.categories });
    void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
  };
}

export function useSaveMedicine(id?: string) {
  const invalidate = useInvalidateCatalog();
  return useMutation({
    mutationFn: (payload: MedicinePayload) => (id ? medicineService.update(id, payload) : medicineService.create(payload)),
    onSuccess: (medicine) => {
      invalidate();
      toast.success(id ? `${medicine.name} updated` : `${medicine.name} added to catalog`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useDeleteMedicine() {
  const invalidate = useInvalidateCatalog();
  return useMutation({
    mutationFn: (id: string) => medicineService.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Medicine deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
