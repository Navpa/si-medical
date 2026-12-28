"use client";

import type { ReactNode } from "react";
import type { Permission } from "@/types";
import { usePermission } from "@/hooks/use-permission";

interface PermissionGateProps {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}

/** Hides UI the current role may not use. Backend must still enforce access. */
export function PermissionGate({ permission, children, fallback = null }: PermissionGateProps) {
  return usePermission(permission) ? <>{children}</> : <>{fallback}</>;
}
