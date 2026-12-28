import type { Address } from "./common";
import type { Permission, Role } from "./auth";

export interface StoreSettings {
  pharmacyName: string;
  legalName: string;
  phone: string;
  email: string;
  gstin: string;
  drugLicenseNumber: string;
  address: Address;
}

export interface TaxSettings {
  gstEnabled: boolean;
  defaultGstRate: number;
  pricesIncludeTax: boolean;
  invoicePrefix: string;
  invoiceFooter: string;
  showHsnOnInvoice: boolean;
}

export interface NotificationSettings {
  lowStockAlerts: boolean;
  expiryAlerts: boolean;
  expiryAlertDays: number;
  dailySummaryEmail: boolean;
  purchaseDueReminders: boolean;
}

export interface ProfileSettings {
  name: string;
  email: string;
  phone: string;
}

export type RolePermissions = Record<Role, Permission[]>;
