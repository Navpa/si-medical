"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { SectionCard } from "@/components/common/section-card";
import { FormActions } from "@/components/forms/form-actions";
import { TextField } from "@/components/forms/form-fields";
import { createUserSchema, type CreateUserFormValues } from "@/lib/validations/user";
import { UserFields } from "./user-fields";
import { useCreateUser } from "./hooks";

export function CreateUserForm() {
  const router = useRouter();
  const create = useCreateUser();
  const form = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { name: "", email: "", phone: "", role: "staff", status: "active", password: "", confirmPassword: "" },
  });

  const onSubmit = ({ confirmPassword: _confirm, ...payload }: CreateUserFormValues) => {
    void _confirm;
    create.mutate(payload, { onSuccess: () => router.push("/users") });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <SectionCard title="Profile & role" description="The role decides which modules this user can open.">
        <UserFields control={form.control} />
      </SectionCard>
      <SectionCard title="Sign-in credentials" description="Share the temporary password securely; the user should change it after first sign-in.">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            control={form.control}
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            description="Min. 8 characters with upper, lower, number and symbol."
            required
          />
          <TextField control={form.control} name="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" required />
        </div>
      </SectionCard>
      <FormActions submitLabel="Create user" isSubmitting={create.isPending} />
    </form>
  );
}
