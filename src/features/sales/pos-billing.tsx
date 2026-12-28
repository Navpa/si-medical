"use client";

import { PosMedicineSearch } from "./pos-medicine-search";
import { PosCartTable } from "./pos-cart-table";
import { PosCheckoutPanel } from "./pos-checkout-panel";

export function PosBilling() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0 space-y-6">
        <PosMedicineSearch />
        <PosCartTable />
      </div>
      <PosCheckoutPanel />
    </div>
  );
}
