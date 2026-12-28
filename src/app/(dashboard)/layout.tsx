import { Suspense } from "react";
import { AppSidebar } from "@/components/layout/sidebar/app-sidebar";
import { AppHeader } from "@/components/layout/header/app-header";
import { AuthGuard } from "@/components/layout/auth-guard";
import { PageSkeleton } from "@/components/common/state-views";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Suspense fallback={<div className="hidden w-64 shrink-0 bg-sidebar lg:block" aria-hidden />}>
        <AppSidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main id="main-content" className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6">
          <Suspense fallback={<PageSkeleton />}>
            <AuthGuard>{children}</AuthGuard>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
