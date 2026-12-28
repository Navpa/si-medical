import Link from "next/link";
import { Cross } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link href="/dashboard" className="flex h-16 items-center gap-2.5 px-4" aria-label={`${siteConfig.name} home`}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
        <Cross className="size-5" aria-hidden />
      </span>
      {!collapsed && (
        <span className="min-w-0 leading-tight">
          <span className="block text-base font-semibold text-white">{siteConfig.name}</span>
          <span className="block truncate text-[11px] text-sidebar-foreground/70">{siteConfig.tagline}</span>
        </span>
      )}
    </Link>
  );
}
