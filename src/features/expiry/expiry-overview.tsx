"use client";

import { CalendarClock, CalendarX2, Hourglass } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/common/stat-card";
import { formatCurrency } from "@/lib/utils/format";
import { ExpiryTable } from "./expiry-table";
import { costValue, useExpiryBatches } from "./use-expiry-batches";

export function ExpiryOverview() {
  const { groups, isLoading, error, refetch } = useExpiryBatches();
  const retry = () => void refetch();
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Expired batches" value={String(groups.expired.length)} hint={`${formatCurrency(costValue(groups.expired))} at cost`} icon={CalendarX2} tone="danger" />
        <StatCard title="Expiring ≤ 30 days" value={String(groups.within30.length)} hint={`${formatCurrency(costValue(groups.within30))} at cost`} icon={Hourglass} tone="warning" />
        <StatCard title="Expiring ≤ 60 days" value={String(groups.within60.length)} hint={`${formatCurrency(costValue(groups.within60))} at cost`} icon={CalendarClock} tone="info" />
      </div>
      <Tabs defaultValue="30">
        <TabsList>
          <TabsTrigger value="expired">Expired ({groups.expired.length})</TabsTrigger>
          <TabsTrigger value="30">≤ 30 days ({groups.within30.length})</TabsTrigger>
          <TabsTrigger value="60">≤ 60 days ({groups.within60.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="expired" className="mt-4">
          <ExpiryTable batches={groups.expired} isLoading={isLoading} error={error} onRetry={retry} emptyTitle="No expired stock" />
        </TabsContent>
        <TabsContent value="30" className="mt-4">
          <ExpiryTable batches={groups.within30} isLoading={isLoading} error={error} onRetry={retry} emptyTitle="Nothing expiring in 30 days" />
        </TabsContent>
        <TabsContent value="60" className="mt-4">
          <ExpiryTable batches={groups.within60} isLoading={isLoading} error={error} onRetry={retry} emptyTitle="Nothing expiring in 60 days" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
