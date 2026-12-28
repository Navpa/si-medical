"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuthStore, hasPermission } from "@/store/auth-store";
import { ROUTE_PERMISSIONS } from "@/lib/constants/navigation";
import { getAuthToken } from "@/lib/utils/session";
import { EmptyState, PageSkeleton } from "@/components/common/state-views";
import { LinkButton } from "@/components/common/link-button";

/**
 * Client-side guard: waits for persisted auth state, redirects signed-out
 * users and hides routes the role cannot access. UX only, not security.
 */
export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const rolePermissions = useAuthStore((state) => state.rolePermissions);
  const hydrated = useAuthStore((state) => state.hasHydrated);
  const signedIn = hydrated && user !== null && getAuthToken() !== null;

  useEffect(() => {
    if (hydrated && !signedIn) {
      useAuthStore.getState().signOut();
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [hydrated, signedIn, router, pathname]);

  if (!signedIn) return <PageSkeleton />;

  const rule = ROUTE_PERMISSIONS.find((entry) => entry.pattern.test(pathname));
  if (rule && !hasPermission(user, rolePermissions, rule.permission)) {
    return (
      <EmptyState
        icon={ShieldAlert}
        title="Access restricted"
        description="Your role does not have permission to view this page. Contact an administrator if you need access."
        action={<LinkButton href="/dashboard" variant="outline">Back to dashboard</LinkButton>}
      />
    );
  }
  return <>{children}</>;
}
