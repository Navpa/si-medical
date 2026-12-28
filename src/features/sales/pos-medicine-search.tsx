"use client";

import { useState, type KeyboardEvent } from "react";
import { Loader2, ScanBarcode, Search } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/status-badge";
import { useMedicines } from "@/features/medicines/hooks";
import { useDebounce } from "@/hooks/use-debounce";
import { medicineService } from "@/services/medicine.service";
import { formatCurrency } from "@/lib/utils/format";
import { useAddToCart } from "./use-add-to-cart";

export function PosMedicineSearch() {
  const [search, setSearch] = useState("");
  const [barcode, setBarcode] = useState("");
  const [scanning, setScanning] = useState(false);
  const debounced = useDebounce(search.trim(), 250);
  const { data = [], isFetching } = useMedicines({ search: debounced, status: "active" });
  const addToCart = useAddToCart();
  const results = debounced ? data.slice(0, 8) : [];

  const handleBarcode = async (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || !barcode.trim()) return;
    event.preventDefault();
    setScanning(true);
    try {
      const matches = await medicineService.list({ search: barcode.trim() });
      const medicine = matches.find((m) => m.barcode === barcode.trim());
      if (!medicine) toast.error(`No medicine found for barcode ${barcode.trim()}`);
      else await addToCart(medicine);
      setBarcode("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Barcode lookup failed");
    } finally {
      setScanning(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardContent className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search medicine, generic or SKU…" aria-label="Search medicines" className="h-10 pl-8" autoFocus />
          </div>
          <div className="relative">
            {scanning ? (
              <Loader2 className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 animate-spin text-muted-foreground" aria-hidden />
            ) : (
              <ScanBarcode className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            )}
            <Input value={barcode} onChange={(e) => setBarcode(e.target.value)} onKeyDown={handleBarcode} placeholder="Scan barcode + Enter" aria-label="Barcode" inputMode="numeric" className="h-10 pl-8 font-mono" />
          </div>
        </div>
        {debounced && (
          <ul className="max-h-72 divide-y overflow-y-auto rounded-lg border" aria-label="Search results">
            {isFetching && results.length === 0 ? (
              <li className="p-4 text-center text-sm text-muted-foreground">Searching…</li>
            ) : results.length === 0 ? (
              <li className="p-4 text-center text-sm text-muted-foreground">No medicines match “{debounced}”.</li>
            ) : (
              results.map((medicine) => (
                <li key={medicine.id}>
                  <button
                    type="button"
                    onClick={() => {
                      void addToCart(medicine);
                      setSearch("");
                    }}
                    className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-accent"
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 font-medium text-secondary">
                        {medicine.name}
                        {medicine.requiresPrescription && <StatusBadge tone="info" label="Rx" />}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">{medicine.genericName} · {medicine.strength} · {medicine.sku}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-sm font-medium">{formatCurrency(medicine.mrp)}</span>
                      <span className={medicine.totalStock > 0 ? "text-xs text-green-700" : "text-xs text-red-600"}>
                        {medicine.totalStock > 0 ? `${medicine.totalStock} in stock` : "Out of stock"}
                      </span>
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
