"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Loader2, MailCheck, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/forms/form-fields";
import { authService } from "@/services/auth.service";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/lib/validations/auth";

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: "" } });
  const request = useMutation({
    mutationFn: (values: ForgotPasswordFormValues) => authService.forgotPassword(values.email),
    onError: (error: Error) => toast.error(error.message),
  });

  if (request.isSuccess) {
    return (
      <div role="status" className="flex gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
        <MailCheck className="size-5 shrink-0" aria-hidden />
        <p>{request.data.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit((values) => request.mutate(values))} className="space-y-4" noValidate>
      <TextField control={form.control} name="email" label="Email address" type="email" autoComplete="email" placeholder="you@pharmacy.com" required />
      <Button type="submit" className="h-10 w-full" disabled={request.isPending}>
        {request.isPending ? <Loader2 className="animate-spin" /> : <Send />}
        Send reset link
      </Button>
    </form>
  );
}
