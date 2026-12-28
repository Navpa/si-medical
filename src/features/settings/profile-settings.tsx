"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/types";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/common/section-card";
import { PageSkeleton } from "@/components/common/state-views";
import { TextField } from "@/components/forms/form-fields";
import { settingsService } from "@/services/settings.service";
import { useAuthStore } from "@/store/auth-store";
import { ROLE_LABELS } from "@/lib/constants/permissions";
import {
  changePasswordSchema,
  profileSchema,
  type ChangePasswordFormValues,
  type ProfileFormValues,
} from "@/lib/validations/settings";
import { SaveBar } from "./settings-form-shell";

export function ProfileSettings() {
  const user = useAuthStore((s) => s.user);
  if (!user) return <PageSkeleton />;
  return (
    <div className="space-y-6">
      <ProfileForm user={user} />
      <ChangePasswordForm />
    </div>
  );
}

function ProfileForm({ user }: { user: User }) {
  const updateUser = useAuthStore((s) => s.updateUser);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, email: user.email, phone: user.phone },
  });
  const save = useMutation({
    mutationFn: settingsService.updateProfile,
    onSuccess: (saved) => {
      updateUser(saved);
      form.reset(saved);
      toast.success("Profile updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
  return (
    <form onSubmit={form.handleSubmit((values) => save.mutate(values))} noValidate>
      <SectionCard title="Personal information" description={`Signed in as ${ROLE_LABELS[user.role]}. Role changes are made by an administrator.`}>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <TextField control={form.control} name="name" label="Full name" autoComplete="name" required />
            <TextField control={form.control} name="email" label="Email" type="email" autoComplete="email" required />
            <TextField control={form.control} name="phone" label="Mobile number" type="tel" autoComplete="tel" required />
          </div>
          <SaveBar isSaving={save.isPending} isDirty={form.formState.isDirty} onReset={() => form.reset()} />
        </div>
      </SectionCard>
    </form>
  );
}

const EMPTY_PASSWORDS: ChangePasswordFormValues = { currentPassword: "", newPassword: "", confirmPassword: "" };

function ChangePasswordForm() {
  const form = useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordSchema), defaultValues: EMPTY_PASSWORDS });
  const change = useMutation({
    mutationFn: ({ currentPassword, newPassword }: ChangePasswordFormValues) => settingsService.changePassword({ currentPassword, newPassword }),
    onSuccess: () => {
      form.reset(EMPTY_PASSWORDS);
      toast.success("Password changed");
    },
    onError: (error: Error) => toast.error(error.message),
  });
  return (
    <form onSubmit={form.handleSubmit((values) => change.mutate(values))} noValidate>
      <SectionCard title="Change password" description="Use at least 8 characters with upper, lower, number and symbol.">
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <TextField control={form.control} name="currentPassword" label="Current password" type="password" autoComplete="current-password" required />
            <TextField control={form.control} name="newPassword" label="New password" type="password" autoComplete="new-password" required />
            <TextField control={form.control} name="confirmPassword" label="Confirm new password" type="password" autoComplete="new-password" required />
          </div>
          <div className="flex justify-end border-t pt-4">
            <Button type="submit" disabled={change.isPending}>
              {change.isPending ? <Loader2 className="animate-spin" /> : <KeyRound />} Update password
            </Button>
          </div>
        </div>
      </SectionCard>
    </form>
  );
}
