"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { categoryService, type CategoryPayload } from "@/services/category.service";
import { queryKeys } from "@/lib/constants/query-keys";

export function useCategories() {
  return useQuery({ queryKey: queryKeys.categories, queryFn: () => categoryService.list() });
}

function useInvalidate() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.categories });
    void queryClient.invalidateQueries({ queryKey: queryKeys.medicines });
  };
}

export function useSaveCategory() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: ({ id, payload }: { id?: string; payload: CategoryPayload }) =>
      id ? categoryService.update(id, payload) : categoryService.create(payload),
    onSuccess: (category, { id }) => {
      invalidate();
      toast.success(id ? `${category.name} updated` : `${category.name} created`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useDeleteCategory() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => categoryService.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Category deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
