"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/forms/form-fields";
import { authService } from "@/services/auth.service";
import { userService } from "@/services/user.service";
import { useAuthStore } from "@/store/auth-store";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { env } from "@/config/env";

const DEMO_ACCOUNTS = [
  { label: "Admin", email: "admin@medistock.app" },
  { label: "Pharmacist", email: "pharmacist@medistock.app" },
  { label: "Staff", email: "staff@medistock.app" },
];
const DEMO_PASSWORD = "Password@123";

function safeRedirect(target: string | null): string {
  return target && target.startsWith("/") && !target.startsWith("//") ? target : "/dashboard";
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const signIn = useAuthStore((state) => state.signIn);
  const setRolePermissions = useAuthStore((state) => state.setRolePermissions);
  const form = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  const login = useMutation({
    mutationFn: authService.login,
    onSuccess: async ({ token, user }) => {
      signIn(token, user);
      try {
        setRolePermissions(await userService.getRolePermissions());
      } catch {
        // Fall back to default role permissions already in the store.
      }
      toast.success(`Welcome back, ${user.name.split(" ")[0]}!`);
      router.replace(safeRedirect(searchParams.get("redirect")));
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return (
    <form onSubmit={form.handleSubmit((values) => login.mutate(values))} className="space-y-4" noValidate>
      <TextField control={form.control} name="email" label="Email address" type="email" autoComplete="email" placeholder="you@pharmacy.com" required />
      <TextField control={form.control} name="password" label="Password" type="password" autoComplete="current-password" placeholder="••••••••" required />
      <div className="flex justify-end">
        <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" className="h-10 w-full" disabled={login.isPending}>
        {login.isPending ? <Loader2 className="animate-spin" /> : <LogIn />}
        Sign in
      </Button>
      {env.showDemoAccounts && (
        <div className="rounded-lg border border-dashed bg-muted/40 p-3">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Demo accounts · password {DEMO_PASSWORD}</p>
          <div className="flex flex-wrap gap-2">
            {DEMO_ACCOUNTS.map((account) => (
              <Button
                key={account.email}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  form.setValue("email", account.email, { shouldValidate: true });
                  form.setValue("password", DEMO_PASSWORD, { shouldValidate: true });
                }}
              >
                {account.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
