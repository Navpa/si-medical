"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { SidebarBrand } from "./sidebar-brand";
import { SidebarNavItem } from "./sidebar-nav-item";
import { useNavSections } from "./use-nav-sections";

interface SidebarContentProps {
  collapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarContent({ collapsed, onNavigate }: SidebarContentProps) {
  const sections = useNavSections();
  return (
    <div className="flex h-full flex-col bg-sidebar">
      <SidebarBrand collapsed={collapsed} />
      <ScrollArea className="min-h-0 flex-1">
        <nav aria-label="Main navigation" className={cn("space-y-6 py-4", collapsed ? "px-2" : "px-3")}>
          {sections.map((section) => (
            <div key={section.title} className="space-y-1">
              {!collapsed && (
                <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-sidebar-foreground/50 uppercase">{section.title}</p>
              )}
              {section.items.map((item) => (
                <SidebarNavItem key={item.href} item={item} collapsed={collapsed} onNavigate={onNavigate} />
              ))}
            </div>
          ))}
        </nav>
      </ScrollArea>
    </div>
  );
}
