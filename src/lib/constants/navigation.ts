import {
  BarChart3,
  Boxes,
  CalendarClock,
  LayoutDashboard,
  Pill,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Truck,
  UserRound,
  Users,
  Receipt,
  type LucideIcon,
} from "lucide-react";
import type { Permission } from "@/types";

export interface NavChild {
  title: string;
  href: string;
}

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  permission: Permission;
  children?: NavChild[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: "Overview",
    items: [{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard, permission: "dashboard.view" }],
  },
  {
    title: "Catalog & Stock",
    items: [
      {
        title: "Medicines",
        href: "/medicines",
        icon: Pill,
        permission: "medicines.view",
        children: [
          { title: "All Medicines", href: "/medicines" },
          { title: "Add Medicine", href: "/medicines/create" },
        ],
      },
      { title: "Categories", href: "/categories", icon: Tags, permission: "categories.manage" },
      {
        title: "Inventory",
        href: "/inventory",
        icon: Boxes,
        permission: "inventory.view",
        children: [
          { title: "Current Stock", href: "/inventory" },
          { title: "Batches", href: "/inventory/batches" },
          { title: "Stock Adjustment", href: "/inventory/stock-adjustment" },
          { title: "Stock Transactions", href: "/inventory/stock-transactions" },
        ],
      },
      {
        title: "Expiry",
        href: "/expiry",
        icon: CalendarClock,
        permission: "expiry.view",
        children: [
          { title: "Overview", href: "/expiry" },
          { title: "Expired", href: "/expiry/expired" },
          { title: "Near Expiry", href: "/expiry/near-expiry" },
        ],
      },
    ],
  },
  {
    title: "Transactions",
    items: [
      {
        title: "Sales & Billing",
        href: "/sales",
        icon: Receipt,
        permission: "sales.view",
        children: [
          { title: "POS Billing", href: "/sales/create" },
          { title: "Sales History", href: "/sales" },
        ],
      },
      {
        title: "Purchases",
        href: "/purchases",
        icon: ShoppingCart,
        permission: "purchases.view",
        children: [
          { title: "All Purchases", href: "/purchases" },
          { title: "New Purchase", href: "/purchases/create" },
        ],
      },
      { title: "Suppliers", href: "/suppliers", icon: Truck, permission: "suppliers.view" },
      { title: "Customers", href: "/customers", icon: UserRound, permission: "customers.view" },
    ],
  },
  {
    title: "Insights & Admin",
    items: [
      {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
        permission: "reports.view",
        children: [
          { title: "Overview", href: "/reports" },
          { title: "Sales", href: "/reports/sales" },
          { title: "Purchases", href: "/reports/purchases" },
          { title: "Inventory", href: "/reports/inventory" },
          { title: "Profit & Loss", href: "/reports/profit-loss" },
        ],
      },
      { title: "Users", href: "/users", icon: Users, permission: "users.manage" },
      { title: "Roles & Permissions", href: "/roles-permissions", icon: ShieldCheck, permission: "users.manage" },
      { title: "Settings", href: "/settings", icon: Settings, permission: "settings.manage" },
    ],
  },
];

/** Human labels for URL segments, used by breadcrumbs. */
export const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  medicines: "Medicines",
  inventory: "Inventory",
  batches: "Batches",
  "stock-adjustment": "Stock Adjustment",
  "stock-transactions": "Stock Transactions",
  categories: "Categories",
  suppliers: "Suppliers",
  purchases: "Purchases",
  sales: "Sales",
  customers: "Customers",
  expiry: "Expiry",
  expired: "Expired",
  "near-expiry": "Near Expiry",
  reports: "Reports",
  "profit-loss": "Profit & Loss",
  users: "Users",
  "roles-permissions": "Roles & Permissions",
  settings: "Settings",
  profile: "Profile",
  store: "Store",
  tax: "Tax & Invoice",
  notifications: "Notifications",
  create: "Create",
  edit: "Edit",
};

/** Route pattern → permission required (optimistic client-side guard only). First match wins. */
export const ROUTE_PERMISSIONS: { pattern: RegExp; permission: Permission }[] = [
  { pattern: /^\/medicines\/(create|[^/]+\/edit)/, permission: "medicines.manage" },
  { pattern: /^\/medicines/, permission: "medicines.view" },
  { pattern: /^\/inventory\/stock-adjustment/, permission: "inventory.adjust" },
  { pattern: /^\/inventory/, permission: "inventory.view" },
  { pattern: /^\/categories/, permission: "categories.manage" },
  { pattern: /^\/suppliers\/create/, permission: "suppliers.manage" },
  { pattern: /^\/suppliers/, permission: "suppliers.view" },
  { pattern: /^\/purchases\/create/, permission: "purchases.manage" },
  { pattern: /^\/purchases/, permission: "purchases.view" },
  { pattern: /^\/sales\/create/, permission: "sales.create" },
  { pattern: /^\/sales/, permission: "sales.view" },
  { pattern: /^\/customers\/create/, permission: "customers.manage" },
  { pattern: /^\/customers/, permission: "customers.view" },
  { pattern: /^\/expiry/, permission: "expiry.view" },
  { pattern: /^\/reports/, permission: "reports.view" },
  { pattern: /^\/(users|roles-permissions)/, permission: "users.manage" },
  { pattern: /^\/settings\/profile/, permission: "dashboard.view" },
  { pattern: /^\/settings/, permission: "settings.manage" },
  { pattern: /^\/dashboard/, permission: "dashboard.view" },
];
