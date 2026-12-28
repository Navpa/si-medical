"use client";

import { create } from "zustand";
import type { Batch, Medicine } from "@/types";

export interface CartItem {
  medicineId: string;
  medicineName: string;
  genericName: string;
  batchId: string;
  batchNumber: string;
  expiryDate: string;
  available: number;
  quantity: number;
  mrp: number;
  discountPercent: number;
  gstRate: number;
  requiresPrescription: boolean;
}

interface CartState {
  items: CartItem[];
  addItem: (medicine: Medicine, batch: Batch) => { ok: boolean; message?: string };
  updateQuantity: (batchId: string, quantity: number) => void;
  updateDiscount: (batchId: string, discountPercent: number) => void;
  changeBatch: (batchId: string, batch: Batch) => void;
  removeItem: (batchId: string) => void;
  clear: () => void;
}

/** POS cart. Each line is tied to one batch so expiry and price are traceable. */
export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
  addItem: (medicine, batch) => {
    const existing = get().items.find((item) => item.batchId === batch.id);
    if (existing) {
      if (existing.quantity >= existing.available) {
        return { ok: false, message: `Only ${existing.available} units in batch ${batch.batchNumber}.` };
      }
      get().updateQuantity(batch.id, existing.quantity + 1);
      return { ok: true };
    }
    set((state) => ({
      items: [
        ...state.items,
        {
          medicineId: medicine.id,
          medicineName: medicine.name,
          genericName: medicine.genericName,
          batchId: batch.id,
          batchNumber: batch.batchNumber,
          expiryDate: batch.expiryDate,
          available: batch.quantity,
          quantity: 1,
          mrp: batch.mrp,
          discountPercent: 0,
          gstRate: medicine.gstRate,
          requiresPrescription: medicine.requiresPrescription,
        },
      ],
    }));
    return { ok: true };
  },
  updateQuantity: (batchId, quantity) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.batchId === batchId ? { ...item, quantity: Math.min(Math.max(1, quantity), item.available) } : item,
      ),
    })),
  updateDiscount: (batchId, discountPercent) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.batchId === batchId ? { ...item, discountPercent: Math.min(Math.max(0, discountPercent), 100) } : item,
      ),
    })),
  changeBatch: (batchId, batch) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.batchId === batchId
          ? {
              ...item,
              batchId: batch.id,
              batchNumber: batch.batchNumber,
              expiryDate: batch.expiryDate,
              available: batch.quantity,
              mrp: batch.mrp,
              quantity: Math.min(item.quantity, batch.quantity),
            }
          : item,
      ),
    })),
  removeItem: (batchId) => set((state) => ({ items: state.items.filter((item) => item.batchId !== batchId) })),
  clear: () => set({ items: [] }),
}));
