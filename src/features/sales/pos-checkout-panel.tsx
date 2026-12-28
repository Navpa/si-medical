"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Trash2 } from "lucide-react";
import type { PaymentMethod } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionCard } from "@/components/common/section-card";
import { AppSelect } from "@/components/forms/app-select";
import { FormFieldShell } from "@/components/forms/form-field-shell";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { useCustomers } from "@/features/customers/hooks";
import { useCartStore } from "@/store/cart-store";
import { PAYMENT_METHODS } from "@/lib/constants/options";
import { calculateTotals } from "@/lib/utils/invoice";
import { formatCurrency } from "@/lib/utils/format";
import { checkoutSchema } from "@/lib/validations/sales";
import { useCreateSale } from "./hooks";
import { PosTotals } from "./pos-totals";

const WALK_IN = "__walk_in__";
type Errors = Partial<Record<string, string>>;

const toNumber = (value: string) => (value === "" ? 0 : Number(value));

export function PosCheckoutPanel() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const { data: customers = [] } = useCustomers();
  const createSale = useCreateSale();
  const [customerId, setCustomerId] = useState(WALK_IN);
  const [walkInName, setWalkInName] = useState("");
  const [walkInPhone, setWalkInPhone] = useState("");
  const [prescriptionNumber, setPrescriptionNumber] = useState("");
  const [billDiscount, setBillDiscount] = useState("0");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [amountReceived, setAmountReceived] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [confirmClear, setConfirmClear] = useState(false);

  const discountPercent = Math.min(Math.max(toNumber(billDiscount), 0), 100);
  const totals = calculateTotals(
    items.map((i) => ({ quantity: i.quantity, unitPrice: i.mrp, discountPercent: i.discountPercent, gstRate: i.gstRate })),
    discountPercent,
  );
  const customer = customers.find((c) => c.id === customerId);
  const requiresPrescription = items.some((i) => i.requiresPrescription);
  const received = amountReceived === "" ? totals.grandTotal : toNumber(amountReceived);
  const change = Math.max(0, received - totals.grandTotal);

  const resetForm = () => {
    clear();
    setCustomerId(WALK_IN);
    setWalkInName("");
    setWalkInPhone("");
    setPrescriptionNumber("");
    setBillDiscount("0");
    setAmountReceived("");
    setErrors({});
  };

  const submit = () => {
    const amount = paymentMethod === "credit" ? toNumber(amountReceived) : received;
    const parsed = checkoutSchema.safeParse({
      itemCount: items.length,
      requiresPrescription,
      prescriptionNumber,
      customerPhone: customer ? customer.phone : walkInPhone,
      paymentMethod,
      amountReceived: amount,
      grandTotal: totals.grandTotal,
      hasCustomer: Boolean(customer),
    });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])));
      return;
    }
    setErrors({});
    createSale.mutate(
      {
        customerId: customer?.id,
        customerName: customer?.name ?? walkInName.trim(),
        customerPhone: customer?.phone ?? walkInPhone.trim(),
        items: items.map((i) => ({
          medicineId: i.medicineId,
          medicineName: i.medicineName,
          batchId: i.batchId,
          batchNumber: i.batchNumber,
          expiryDate: i.expiryDate,
          quantity: i.quantity,
          mrp: i.mrp,
          discountPercent: i.discountPercent,
          gstRate: i.gstRate,
        })),
        billDiscountPercent: discountPercent,
        paymentMethod,
        amountReceived: amount,
        prescriptionNumber: prescriptionNumber.trim(),
      },
      {
        onSuccess: (sale) => {
          resetForm();
          router.push(`/sales/${sale.id}?print=1`);
        },
      },
    );
  };

  const customerOptions = [{ value: WALK_IN, label: "Walk-in customer" }, ...customers.map((c) => ({ value: c.id, label: `${c.name} · ${c.phone}` }))];

  return (
    <SectionCard title="Checkout" className="lg:sticky lg:top-20">
      <div className="space-y-4">
        <FormFieldShell id="pos-customer" label="Customer">
          <AppSelect id="pos-customer" value={customerId} onValueChange={(v) => setCustomerId(v || WALK_IN)} options={customerOptions} />
        </FormFieldShell>
        {!customer && (
          <div className="grid grid-cols-2 gap-2">
            <Input aria-label="Walk-in customer name" placeholder="Name (optional)" value={walkInName} onChange={(e) => setWalkInName(e.target.value)} />
            <div className="space-y-1">
              <Input aria-label="Walk-in customer phone" placeholder="Phone (optional)" inputMode="tel" value={walkInPhone} onChange={(e) => setWalkInPhone(e.target.value)} aria-invalid={Boolean(errors.customerPhone) || undefined} />
              {errors.customerPhone && <p role="alert" className="text-xs text-destructive">{errors.customerPhone}</p>}
            </div>
          </div>
        )}
        <FormFieldShell id="pos-rx" label="Prescription number" required={requiresPrescription} error={errors.prescriptionNumber} description={requiresPrescription ? "Cart contains Rx medicines." : undefined}>
          <Input id="pos-rx" value={prescriptionNumber} onChange={(e) => setPrescriptionNumber(e.target.value)} placeholder="e.g. RX-1042" aria-invalid={Boolean(errors.prescriptionNumber) || undefined} />
        </FormFieldShell>
        <div className="grid grid-cols-2 gap-3">
          <FormFieldShell id="pos-discount" label="Bill discount %">
            <Input id="pos-discount" type="number" min={0} max={100} value={billDiscount} onChange={(e) => setBillDiscount(e.target.value)} />
          </FormFieldShell>
          <FormFieldShell id="pos-payment" label="Payment method" error={errors.paymentMethod}>
            <AppSelect id="pos-payment" value={paymentMethod} onValueChange={(v) => setPaymentMethod((v || "cash") as PaymentMethod)} options={PAYMENT_METHODS} />
          </FormFieldShell>
        </div>
        <PosTotals totals={totals} />
        <FormFieldShell id="pos-received" label="Amount received (₹)" error={errors.amountReceived} description={paymentMethod === "credit" ? "Advance amount; balance is added to customer credit." : `Change due: ${formatCurrency(change)}`}>
          <Input id="pos-received" type="number" min={0} step="0.01" value={amountReceived} placeholder={paymentMethod === "credit" ? "0.00" : totals.grandTotal.toFixed(2)} onChange={(e) => setAmountReceived(e.target.value)} aria-invalid={Boolean(errors.amountReceived) || undefined} />
        </FormFieldShell>
        {errors.itemCount && <p role="alert" className="text-sm text-destructive">{errors.itemCount}</p>}
        <div className="grid gap-2">
          <Button className="h-11 text-base" onClick={submit} disabled={createSale.isPending || items.length === 0}>
            {createSale.isPending ? <Loader2 className="animate-spin" /> : <CheckCircle2 />}
            Complete sale · {formatCurrency(totals.grandTotal)}
          </Button>
          <Button variant="outline" onClick={() => setConfirmClear(true)} disabled={items.length === 0 || createSale.isPending}>
            <Trash2 /> Clear cart
          </Button>
        </div>
      </div>
      <ConfirmDialog
        open={confirmClear}
        onOpenChange={setConfirmClear}
        title="Clear the cart?"
        description="All items and checkout details for this bill will be removed."
        confirmLabel="Clear cart"
        onConfirm={() => {
          resetForm();
          setConfirmClear(false);
        }}
      />
    </SectionCard>
  );
}
