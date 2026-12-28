"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { NotificationSettings, StoreSettings, TaxSettings } from "@/types";
import { settingsService } from "@/services/settings.service";
import { queryKeys } from "@/lib/constants/query-keys";

type Section = "store" | "tax" | "notifications";

interface SectionMap {
  store: StoreSettings;
  tax: TaxSettings;
  notifications: NotificationSettings;
}

const loaders: { [K in Section]: () => Promise<SectionMap[K]> } = {
  store: () => settingsService.getStore(),
  tax: () => settingsService.getTax(),
  notifications: () => settingsService.getNotifications(),
};

const savers: { [K in Section]: (payload: SectionMap[K]) => Promise<SectionMap[K]> } = {
  store: (p) => settingsService.updateStore(p),
  tax: (p) => settingsService.updateTax(p),
  notifications: (p) => settingsService.updateNotifications(p),
};

const LABELS: Record<Section, string> = { store: "Store details", tax: "Tax & invoice settings", notifications: "Notification preferences" };

export function useSettings<K extends Section>(section: K) {
  return useQuery({ queryKey: [...queryKeys.settings, section], queryFn: loaders[section] });
}

export function useSaveSettings<K extends Section>(section: K) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SectionMap[K]) => savers[section](payload),
    onSuccess: (saved) => {
      queryClient.setQueryData([...queryKeys.settings, section], saved);
      toast.success(`${LABELS[section]} saved`);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
