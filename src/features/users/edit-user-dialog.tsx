"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import type { User } from "@/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { userBaseSchema, type UserBaseFormValues } from "@/lib/validations/user";
import { UserFields } from "./user-fields";
import { useUpdateUser } from "./hooks";

interface EditUserDialogProps {
  user: User | null;
  onOpenChange: (open: boolean) => void;
}

export function EditUserDialog({ user, onOpenChange }: EditUserDialogProps) {
  return (
    <Dialog open={user !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit user</DialogTitle>
          <DialogDescription>Update profile details, role and account status.</DialogDescription>
        </DialogHeader>
        {user && <EditUserForm key={user.id} user={user} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function EditUserForm({ user, onDone }: { user: User; onDone: () => void }) {
  const update = useUpdateUser();
  const form = useForm<UserBaseFormValues>({
    resolver: zodResolver(userBaseSchema),
    defaultValues: { name: user.name, email: user.email, phone: user.phone, role: user.role, status: user.status },
  });
  return (
    <form onSubmit={form.handleSubmit((payload) => update.mutate({ id: user.id, payload }, { onSuccess: onDone }))} className="space-y-6" noValidate>
      <UserFields control={form.control} />
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone} disabled={update.isPending}>Cancel</Button>
        <Button type="submit" disabled={update.isPending}>
          {update.isPending && <Loader2 className="animate-spin" />} Save changes
        </Button>
      </DialogFooter>
    </form>
  );
}
