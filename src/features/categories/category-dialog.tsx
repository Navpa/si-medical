"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import type { Category } from "@/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SelectField, TextField, TextareaField } from "@/components/forms/form-fields";
import { STATUS_OPTIONS } from "@/lib/constants/options";
import { categorySchema, type CategoryFormValues } from "@/lib/validations/category";
import { useSaveCategory } from "./hooks";

interface CategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: Category | null;
}

const EMPTY: CategoryFormValues = { name: "", description: "", status: "active" };

export function CategoryDialog({ open, onOpenChange, category }: CategoryDialogProps) {
  const save = useSaveCategory();
  const form = useForm<CategoryFormValues>({ resolver: zodResolver(categorySchema), defaultValues: EMPTY });

  useEffect(() => {
    if (open) form.reset(category ? { name: category.name, description: category.description, status: category.status } : EMPTY);
  }, [open, category, form]);

  const onSubmit = (payload: CategoryFormValues) =>
    save.mutate({ id: category?.id, payload }, { onSuccess: () => onOpenChange(false) });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{category ? "Edit category" : "New category"}</DialogTitle>
          <DialogDescription>Categories group medicines for filtering and reporting.</DialogDescription>
        </DialogHeader>
        <form id="category-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <TextField control={form.control} name="name" label="Name" placeholder="e.g. Antibiotics" required />
          <TextareaField control={form.control} name="description" label="Description" rows={3} />
          <SelectField control={form.control} name="status" label="Status" options={STATUS_OPTIONS} required />
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={save.isPending}>Cancel</Button>
          <Button type="submit" form="category-form" disabled={save.isPending}>
            {save.isPending && <Loader2 className="animate-spin" />}
            {category ? "Save changes" : "Create category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
