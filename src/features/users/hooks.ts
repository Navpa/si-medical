"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { CreateUserPayload, RolePermissions } from "@/types";
import { userService, type UpdateUserPayload } from "@/services/user.service";
import { queryKeys } from "@/lib/constants/query-keys";
import { useAuthStore } from "@/store/auth-store";

export function useUsers() {
  return useQuery({ queryKey: queryKeys.users, queryFn: () => userService.list() });
}

function useInvalidateUsers() {
  const queryClient = useQueryClient();
  return () => void queryClient.invalidateQueries({ queryKey: queryKeys.users });
}

export function useCreateUser() {
  const invalidate = useInvalidateUsers();
  return useMutation({
    mutationFn: (payload: CreateUserPayload) => userService.create(payload),
    onSuccess: (user) => {
      invalidate();
      toast.success(`${user.name} has been added`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useUpdateUser() {
  const invalidate = useInvalidateUsers();
  const currentUser = useAuthStore((s) => s.user);
  const updateCurrent = useAuthStore((s) => s.updateUser);
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateUserPayload }) => userService.update(id, payload),
    onSuccess: (user) => {
      invalidate();
      if (user.id === currentUser?.id) updateCurrent(user);
      toast.success(`${user.name} updated`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useDeleteUser() {
  const invalidate = useInvalidateUsers();
  return useMutation({
    mutationFn: (id: string) => userService.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("User deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useRolePermissions() {
  return useQuery({ queryKey: queryKeys.rolePermissions, queryFn: () => userService.getRolePermissions() });
}

export function useSaveRolePermissions() {
  const queryClient = useQueryClient();
  const setRolePermissions = useAuthStore((s) => s.setRolePermissions);
  return useMutation({
    mutationFn: (payload: RolePermissions) => userService.updateRolePermissions(payload),
    onSuccess: (saved) => {
      queryClient.setQueryData(queryKeys.rolePermissions, saved);
      setRolePermissions(saved);
      toast.success("Role permissions saved");
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
