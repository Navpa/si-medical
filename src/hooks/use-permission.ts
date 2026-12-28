"use client";

import type { Permission } from "@/types";
import { hasPermission, useAuthStore } from "@/store/auth-store";

export function usePermission(permission: Permission): boolean {
  const user = useAuthStore((state) => state.user);
  const rolePermissions = useAuthStore((state) => state.rolePermissions);
  return hasPermission(user, rolePermissions, permission);
}
