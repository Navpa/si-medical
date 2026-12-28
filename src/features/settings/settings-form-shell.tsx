"use client";

import type { ReactNode } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/common/state-views";

interface SettingsLoaderProps<T> {
  data: T | undefined;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  children: (data: T) => ReactNode;
}

/** Shared loading / error handling for settings pages. */
export function SettingsLoader<T>({ data, isLoading, error, onRetry, children }: SettingsLoaderProps<T>) {
  if (isLoading) {
    return (
      <div className="space-y-4" aria-busy="true">
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
      </div>
    );
  }
  if (error || data === undefined) return <ErrorState message={error?.message} onRetry={onRetry} />;
  return <>{children(data)}</>;
}

export function SaveBar({ isSaving, isDirty, onReset }: { isSaving: boolean; isDirty: boolean; onReset: () => void }) {
  return (
    <div className="flex flex-col-reverse items-stretch gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-end">
      {isDirty && <span className="text-xs font-medium text-amber-600 sm:mr-auto">You have unsaved changes</span>}
      <Button type="button" variant="outline" onClick={onReset} disabled={!isDirty || isSaving}>Discard</Button>
      <Button type="submit" disabled={!isDirty || isSaving}>
        {isSaving ? <Loader2 className="animate-spin" /> : <Save />} Save changes
      </Button>
    </div>
  );
}
