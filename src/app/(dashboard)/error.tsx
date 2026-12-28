"use client";

import { ErrorState } from "@/components/common/state-views";

export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  const message = error instanceof Error && error.message ? error.message : "An unexpected error occurred.";
  return <ErrorState message={message} onRetry={retry} />;
}
