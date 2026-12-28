"use client";

import { useCallback, useState } from "react";

/** Holds the item pending a destructive confirmation. Callbacks are stable. */
export function useConfirmTarget<T>() {
  const [target, setTarget] = useState<T | null>(null);
  const request = useCallback((item: T) => setTarget(item), []);
  const close = useCallback(() => setTarget(null), []);
  const onOpenChange = useCallback((open: boolean) => {
    if (!open) setTarget(null);
  }, []);
  return { target, open: target !== null, request, close, onOpenChange };
}
