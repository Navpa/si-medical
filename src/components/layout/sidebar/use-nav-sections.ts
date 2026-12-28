"use client";

import { NAV_SECTIONS, type NavSection } from "@/lib/constants/navigation";
import { hasPermission, useAuthStore } from "@/store/auth-store";

/** Navigation filtered by the signed-in user's role permissions. */
export function useNavSections(): NavSection[] {
  const user = useAuthStore((state) => state.user);
  const rolePermissions = useAuthStore((state) => state.rolePermissions);
  return NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => hasPermission(user, rolePermissions, item.permission)),
  })).filter((section) => section.items.length > 0);
}

export function isPathActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
