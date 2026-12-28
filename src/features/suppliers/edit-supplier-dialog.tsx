"use client";

import type { Supplier } from "@/types";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SupplierForm } from "./supplier-form";

interface EditSupplierDialogProps {
  supplier: Supplier | null;
  onOpenChange: (open: boolean) => void;
}

export function EditSupplierDialog({ supplier, onOpenChange }: EditSupplierDialogProps) {
  return (
    <Dialog open={supplier !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Edit supplier</DialogTitle>
          <DialogDescription>Update contact, licensing and payment details.</DialogDescription>
        </DialogHeader>
        {supplier && <SupplierForm supplier={supplier} onSaved={() => onOpenChange(false)} onCancel={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}
