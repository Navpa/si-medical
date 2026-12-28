export interface LineAmountsInput {
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  gstRate: number;
}

export interface LineAmounts {
  gross: number;
  discount: number;
  taxable: number;
  tax: number;
  total: number;
}

const round = (value: number) => Math.round(value * 100) / 100;

/** GST is computed on the discounted (taxable) value, exclusive pricing. */
export function calculateLine(input: LineAmountsInput): LineAmounts {
  const gross = input.quantity * input.unitPrice;
  const discount = (gross * input.discountPercent) / 100;
  const taxable = gross - discount;
  const tax = (taxable * input.gstRate) / 100;
  return {
    gross: round(gross),
    discount: round(discount),
    taxable: round(taxable),
    tax: round(tax),
    total: round(taxable + tax),
  };
}

export interface InvoiceTotals {
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  grandTotal: number;
}

export function calculateTotals(
  lines: LineAmountsInput[],
  billDiscountPercent = 0,
): InvoiceTotals {
  const totals = lines.map(calculateLine).reduce(
    (acc, line) => ({
      subtotal: acc.subtotal + line.gross,
      discountTotal: acc.discountTotal + line.discount,
      taxable: acc.taxable + line.taxable,
      taxTotal: acc.taxTotal + line.tax,
    }),
    { subtotal: 0, discountTotal: 0, taxable: 0, taxTotal: 0 },
  );
  const billDiscount = (totals.taxable * billDiscountPercent) / 100;
  const taxAfterBill = totals.taxTotal * (1 - billDiscountPercent / 100);
  return {
    subtotal: round(totals.subtotal),
    discountTotal: round(totals.discountTotal + billDiscount),
    taxTotal: round(taxAfterBill),
    grandTotal: round(totals.taxable - billDiscount + taxAfterBill),
  };
}
