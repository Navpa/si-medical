"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Permission, RolePermissions, User } from "@/types";
import { DEFAULT_ROLE_PERMISSIONS } from "@/lib/constants/permissions";
import { clearAuthSession, setAuthSession } from "@/lib/utils/session";

interface AuthState {
  user: User | null;
  rolePermissions: RolePermissions;
  hasHydrated: boolean;
  signIn: (token: string, user: User) => void;
  signOut: () => void;
  updateUser: (patch: Partial<User>) => void;
  setRolePermissions: (permissions: RolePermissions) => void;
  setHasHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      rolePermissions: DEFAULT_ROLE_PERMISSIONS,
      hasHydrated: false,
      signIn: (token, user) => {
        setAuthSession(token);
        set({ user });
      },
      signOut: () => {
        clearAuthSession();
        set({ user: null });
      },
      updateUser: (patch) => set((state) => ({ user: state.user ? { ...state.user, ...patch } : null })),
      setRolePermissions: (rolePermissions) => set({ rolePermissions }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "pharmacy-auth",
      partialize: (state) => ({ user: state.user, rolePermissions: state.rolePermissions }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);

export function hasPermission(user: User | null, rolePermissions: RolePermissions, permission: Permission): boolean {
  if (!user) return false;
  return rolePermissions[user.role].includes(permission);
}
