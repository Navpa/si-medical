import type {
  AdjustmentReason,
  DosageForm,
  PaymentMethod,
  SelectOption,
  StockTransactionType,
} from "@/types";

export const DOSAGE_FORMS: { value: DosageForm; label: string }[] = [
  { value: "tablet", label: "Tablet" },
  { value: "capsule", label: "Capsule" },
  { value: "syrup", label: "Syrup" },
  { value: "injection", label: "Injection" },
  { value: "ointment", label: "Ointment" },
  { value: "drops", label: "Drops" },
  { value: "inhaler", label: "Inhaler" },
  { value: "powder", label: "Powder" },
];

export const GST_RATES: SelectOption[] = [0, 5, 12, 18, 28].map((rate) => ({
  value: String(rate),
  label: `${rate}%`,
}));

export const STATUS_OPTIONS: SelectOption[] = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export const PAYMENT_METHODS: { value: PaymentMethod; label: string }[] = [
  { value: "cash", label: "Cash" },
  { value: "card", label: "Card" },
  { value: "upi", label: "UPI" },
  { value: "credit", label: "Credit" },
];

export const ADJUSTMENT_REASONS: { value: AdjustmentReason; label: string }[] = [
  { value: "damaged", label: "Damaged / Broken" },
  { value: "lost", label: "Lost / Theft" },
  { value: "count_correction", label: "Physical count correction" },
  { value: "expired", label: "Expired write-off" },
  { value: "returned_to_supplier", label: "Returned to supplier" },
  { value: "other", label: "Other" },
];

export const TRANSACTION_TYPE_LABELS: Record<StockTransactionType, string> = {
  purchase: "Purchase",
  sale: "Sale",
  sale_return: "Sales Return",
  purchase_return: "Purchase Return",
  adjustment_in: "Adjustment (+)",
  adjustment_out: "Adjustment (−)",
  expired_writeoff: "Expired Write-off",
};

export const INDIAN_STATES = [
  "Andhra Pradesh", "Bihar", "Delhi", "Gujarat", "Haryana", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana",
  "Uttar Pradesh", "West Bengal",
];
