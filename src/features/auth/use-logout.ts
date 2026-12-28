"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const signOut = useAuthStore((state) => state.signOut);

  return async () => {
    try {
      await authService.logout();
    } finally {
      signOut();
      queryClient.clear();
      toast.success("You have been signed out.");
      router.replace("/login");
    }
  };
}
