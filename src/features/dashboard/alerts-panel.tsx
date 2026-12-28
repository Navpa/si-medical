"use client";

import Link from "next/link";
import type { AppNotification } from "@/types";
import { SectionCard } from "@/components/common/section-card";
import { EmptyState } from "@/components/common/state-views";
import { StatusBadge } from "@/components/common/status-badge";
import { useNotifications } from "./hooks";

const TONES = { low_stock: ["warning", "Low stock"], expiry: ["danger", "Expiring"], expired: ["danger", "Expired"], system: ["info", "Info"] } as const;

export function AlertsPanel() {
  const { data = [], isLoading } = useNotifications();
  const alerts: AppNotification[] = data.slice(0, 6);
  return (
    <SectionCard title="Stock Alerts" description="Low stock and expiry warnings">
      {isLoading ? (
        <p className="py-6 text-center text-sm text-muted-foreground">Loading alerts…</p>
      ) : alerts.length === 0 ? (
        <EmptyState title="No active alerts" description="Stock levels and expiry dates look healthy." />
      ) : (
        <ul className="divide-y">
          {alerts.map((alert) => {
            const [tone, label] = TONES[alert.type];
            return (
              <li key={alert.id}>
                <Link href={alert.href} className="-mx-2 flex items-start justify-between gap-3 rounded-lg px-2 py-3 hover:bg-muted/60">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{alert.title.replace(/^[^:]+:\s*/, "")}</span>
                    <span className="block text-xs text-muted-foreground">{alert.message}</span>
                  </span>
                  <StatusBadge tone={tone} label={label} />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
