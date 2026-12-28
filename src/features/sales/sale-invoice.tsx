"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Printer, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { SaleStatusBadge } from "@/components/common/status-badges";
import { ErrorState, PageSkeleton } from "@/components/common/state-views";
import { PermissionGate } from "@/components/common/permission-gate";
import { useMedicines } from "@/features/medicines/hooks";
import { useInvoiceSettings, useSale } from "./hooks";
import { InvoiceDocument } from "./invoice-document";
import { SaleReturnDialog } from "./sale-return-dialog";

export function SaleInvoice({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sale = useSale(id);
  const settings = useInvoiceSettings();
  const { data: medicines = [] } = useMedicines();
  const [returnOpen, setReturnOpen] = useState(false);
  const autoPrint = searchParams.get("print") === "1";
  const ready = Boolean(sale.data && settings.data);

  const hsnByMedicine = useMemo(() => Object.fromEntries(medicines.map((m) => [m.id, m.hsnCode])), [medicines]);

  useEffect(() => {
    if (!autoPrint || !ready) return;
    const timer = setTimeout(() => {
      window.print();
      router.replace(pathname);
    }, 300);
    return () => clearTimeout(timer);
  }, [autoPrint, ready, router, pathname]);

  if (sale.isLoading || settings.isLoading) return <PageSkeleton />;
  if (sale.error || settings.error || !sale.data || !settings.data) {
    return <ErrorState message={(sale.error ?? settings.error)?.message ?? "Invoice not found."} onRetry={() => { void sale.refetch(); void settings.refetch(); }} />;
  }

  const data = sale.data;
  const returnable = data.status !== "returned";

  return (
    <div className="space-y-6">
      <div className="no-print">
        <PageHeader
          title={`Invoice ${data.invoiceNumber}`}
          description={`${data.customerName} · ${data.items.length} item(s)`}
          actions={
            <>
              <SaleStatusBadge status={data.status} />
              <PermissionGate permission="sales.return">
                {returnable && (
                  <Button variant="outline" onClick={() => setReturnOpen(true)}>
                    <Undo2 /> Sales return
                  </Button>
                )}
              </PermissionGate>
              <Button onClick={() => window.print()}>
                <Printer /> Print invoice
              </Button>
            </>
          }
        />
      </div>
      <div className="mx-auto max-w-4xl">
        <InvoiceDocument sale={data} store={settings.data.store} tax={settings.data.tax} hsnByMedicine={hsnByMedicine} />
      </div>
      {returnable && <SaleReturnDialog sale={data} open={returnOpen} onOpenChange={setReturnOpen} />}
    </div>
  );
}
