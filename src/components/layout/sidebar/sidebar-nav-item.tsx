"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/lib/constants/navigation";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { isPathActive } from "./use-nav-sections";

interface SidebarNavItemProps {
  item: NavItem;
  collapsed: boolean;
  onNavigate?: () => void;
}

const itemClass = (active: boolean) =>
  cn(
    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
    active ? "bg-primary text-white shadow-sm" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-white",
  );

export function SidebarNavItem({ item, collapsed, onNavigate }: SidebarNavItemProps) {
  const pathname = usePathname();
  const active = isPathActive(pathname, item.href);
  const [open, setOpen] = useState(active);
  const Icon = item.icon;

  if (collapsed || !item.children) {
    const link = (
      <Link href={item.href} onClick={onNavigate} className={cn(itemClass(active), collapsed && "justify-center px-0")} aria-current={active ? "page" : undefined}>
        <Icon className="size-[18px] shrink-0" aria-hidden />
        {!collapsed && <span className="truncate">{item.title}</span>}
        {collapsed && <span className="sr-only">{item.title}</span>}
      </Link>
    );
    if (!collapsed) return link;
    return (
      <Tooltip>
        <TooltipTrigger render={<div />}>{link}</TooltipTrigger>
        <TooltipContent side="right">{item.title}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={cn(itemClass(false), active && "text-white")}
        aria-expanded={open}
      >
        <Icon className="size-[18px] shrink-0" aria-hidden />
        <span className="flex-1 truncate text-left">{item.title}</span>
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <ul className="mt-1 ml-[22px] space-y-0.5 border-l border-sidebar-border pl-3">
          {item.children.map((child) => {
            const childActive = pathname === child.href || (child.href !== item.href && pathname.startsWith(`${child.href}/`));
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onNavigate}
                  aria-current={childActive ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-2.5 py-1.5 text-[13px] transition-colors",
                    childActive ? "bg-sidebar-accent font-medium text-white" : "text-sidebar-foreground/80 hover:text-white",
                  )}
                >
                  {child.title}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
