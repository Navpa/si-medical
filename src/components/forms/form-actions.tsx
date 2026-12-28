"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface FormActionsProps {
  submitLabel: string;
  isSubmitting: boolean;
  onCancel?: () => void;
}

export function FormActions({ submitLabel, isSubmitting, onCancel }: FormActionsProps) {
  const router = useRouter();
  return (
    <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
      <Button type="button" variant="outline" onClick={onCancel ?? (() => router.back())} disabled={isSubmitting}>
        Cancel
      </Button>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" />}
        {submitLabel}
      </Button>
    </div>
  );
}
