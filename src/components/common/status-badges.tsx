import type { ExpiryStatus, PaymentStatus, PurchaseStatus, SaleStatus, Status } from "@/types";
import { daysUntilExpiry, getExpiryStatus } from "@/lib/utils/expiry";
import { StatusBadge, type BadgeTone } from "./status-badge";

export function ActiveStatusBadge({ status }: { status: Status }) {
  return <StatusBadge tone={status === "active" ? "success" : "neutral"} label={status === "active" ? "Active" : "Inactive"} />;
}

export function StockStatusBadge({ quantity, minimum }: { quantity: number; minimum: number }) {
  if (quantity === 0) return <StatusBadge tone="danger" label="Out of stock" />;
  if (quantity <= minimum) return <StatusBadge tone="warning" label="Low stock" />;
  return <StatusBadge tone="success" label="In stock" />;
}

const EXPIRY_TONES: Record<ExpiryStatus, BadgeTone> = {
  expired: "danger",
  critical: "danger",
  warning: "warning",
  good: "success",
};

export function ExpiryBadge({ expiryDate }: { expiryDate: string }) {
  const status = getExpiryStatus(expiryDate);
  const days = daysUntilExpiry(expiryDate);
  const label = status === "expired" ? `Expired ${Math.abs(days)}d ago` : status === "good" ? "Good" : `${days}d left`;
  return <StatusBadge tone={EXPIRY_TONES[status]} label={label} />;
}

const PAYMENT_TONES: Record<PaymentStatus, BadgeTone> = { paid: "success", partial: "warning", unpaid: "danger" };

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <StatusBadge tone={PAYMENT_TONES[status]} label={status[0].toUpperCase() + status.slice(1)} />;
}

const PURCHASE_TONES: Record<PurchaseStatus, BadgeTone> = { draft: "neutral", ordered: "info", received: "success", returned: "warning" };

export function PurchaseStatusBadge({ status }: { status: PurchaseStatus }) {
  return <StatusBadge tone={PURCHASE_TONES[status]} label={status[0].toUpperCase() + status.slice(1)} />;
}

const SALE_LABELS: Record<SaleStatus, [BadgeTone, string]> = {
  completed: ["success", "Completed"],
  partially_returned: ["warning", "Partially returned"],
  returned: ["danger", "Returned"],
};

export function SaleStatusBadge({ status }: { status: SaleStatus }) {
  const [tone, label] = SALE_LABELS[status];
  return <StatusBadge tone={tone} label={label} />;
}
