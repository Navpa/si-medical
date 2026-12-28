"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, Bell, CalendarX2, PackageMinus } from "lucide-react";
import type { AppNotification } from "@/types";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMarkNotificationsRead, useNotifications } from "@/features/dashboard/hooks";
import { formatRelative } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

const ICONS: Record<AppNotification["type"], { icon: typeof Bell; className: string }> = {
  low_stock: { icon: PackageMinus, className: "bg-amber-50 text-amber-600" },
  expiry: { icon: AlertTriangle, className: "bg-orange-50 text-orange-600" },
  expired: { icon: CalendarX2, className: "bg-red-50 text-red-600" },
  system: { icon: Bell, className: "bg-sky-50 text-sky-600" },
};

export function NotificationsMenu() {
  const router = useRouter();
  const { data = [], isLoading } = useNotifications();
  const markRead = useMarkNotificationsRead();
  const unread = data.filter((n) => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${unread} unread`} />}>
        <Bell className="size-5" />
        {unread > 0 && (
          <span className="absolute top-1 right-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] leading-4 font-semibold text-white">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(92vw,380px)] gap-0 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className="text-sm font-semibold text-secondary">Notifications</p>
          <Button variant="link" size="sm" className="h-auto p-0" disabled={unread === 0 || markRead.isPending} onClick={() => markRead.mutate()}>
            Mark all as read
          </Button>
        </div>
        <ScrollArea className="max-h-96">
          {isLoading ? (
            <p className="p-6 text-center text-sm text-muted-foreground">Loading…</p>
          ) : data.length === 0 ? (
            <p className="p-6 text-center text-sm text-muted-foreground">You&apos;re all caught up.</p>
          ) : (
            <ul className="divide-y">
              {data.slice(0, 30).map((notification) => {
                const { icon: Icon, className } = ICONS[notification.type];
                return (
                  <li key={notification.id}>
                    <button
                      type="button"
                      onClick={() => router.push(notification.href)}
                      className={cn("flex w-full gap-3 px-4 py-3 text-left hover:bg-muted/60", !notification.read && "bg-accent/40")}
                    >
                      <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", className)}>
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{notification.title}</span>
                        <span className="block text-xs text-muted-foreground">{notification.message}</span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">{formatRelative(notification.createdAt)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
