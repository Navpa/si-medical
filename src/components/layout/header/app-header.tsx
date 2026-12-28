"use client";

import { Suspense } from "react";
import { Menu, PanelLeftClose, PanelLeftOpen, ScanBarcode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LinkButton } from "@/components/common/link-button";
import { PermissionGate } from "@/components/common/permission-gate";
import { useUiStore } from "@/store/ui-store";
import { AppBreadcrumb } from "../breadcrumb/app-breadcrumb";
import { NotificationsMenu } from "./notifications-menu";
import { UserMenu } from "./user-menu";

export function AppHeader() {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const setMobileOpen = useUiStore((state) => state.setMobileSidebarOpen);

  return (
    <header className="no-print sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-white/90 px-4 backdrop-blur sm:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
        <Menu className="size-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="hidden lg:inline-flex"
        onClick={toggleSidebar}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
      </Button>
      <div className="min-w-0 flex-1">
        <Suspense fallback={null}>
          <AppBreadcrumb />
        </Suspense>
      </div>
      <PermissionGate permission="sales.create">
        <LinkButton href="/sales/create" size="sm" className="hidden h-9 sm:inline-flex">
          <ScanBarcode /> New Bill
        </LinkButton>
      </PermissionGate>
      <NotificationsMenu />
      <UserMenu />
    </header>
  );
}
