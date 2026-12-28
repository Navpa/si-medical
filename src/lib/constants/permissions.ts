import type { Permission, Role, RolePermissions } from "@/types";

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrator",
  pharmacist: "Pharmacist",
  staff: "Staff",
};

export const PERMISSION_GROUPS: { module: string; permissions: { key: Permission; label: string }[] }[] = [
  { module: "Dashboard", permissions: [{ key: "dashboard.view", label: "View dashboard" }] },
  {
    module: "Medicines",
    permissions: [
      { key: "medicines.view", label: "View medicines" },
      { key: "medicines.manage", label: "Create, edit and delete medicines" },
      { key: "categories.manage", label: "Manage categories" },
    ],
  },
  {
    module: "Inventory",
    permissions: [
      { key: "inventory.view", label: "View stock and batches" },
      { key: "inventory.adjust", label: "Adjust stock" },
      { key: "expiry.view", label: "View expiry tracking" },
    ],
  },
  {
    module: "Purchasing",
    permissions: [
      { key: "suppliers.view", label: "View suppliers" },
      { key: "suppliers.manage", label: "Manage suppliers" },
      { key: "purchases.view", label: "View purchases" },
      { key: "purchases.manage", label: "Create purchases and returns" },
    ],
  },
  {
    module: "Sales",
    permissions: [
      { key: "sales.view", label: "View sales history" },
      { key: "sales.create", label: "Create bills (POS)" },
      { key: "sales.return", label: "Process sales returns" },
      { key: "customers.view", label: "View customers" },
      { key: "customers.manage", label: "Manage customers" },
    ],
  },
  {
    module: "Administration",
    permissions: [
      { key: "reports.view", label: "View reports" },
      { key: "users.manage", label: "Manage users and roles" },
      { key: "settings.manage", label: "Manage store settings" },
    ],
  },
];

export const ALL_PERMISSIONS: Permission[] = PERMISSION_GROUPS.flatMap((group) =>
  group.permissions.map((permission) => permission.key),
);

export const DEFAULT_ROLE_PERMISSIONS: RolePermissions = {
  admin: ALL_PERMISSIONS,
  pharmacist: [
    "dashboard.view",
    "medicines.view",
    "medicines.manage",
    "categories.manage",
    "inventory.view",
    "inventory.adjust",
    "expiry.view",
    "suppliers.view",
    "purchases.view",
    "purchases.manage",
    "sales.view",
    "sales.create",
    "sales.return",
    "customers.view",
    "customers.manage",
    "reports.view",
  ],
  staff: [
    "dashboard.view",
    "medicines.view",
    "inventory.view",
    "expiry.view",
    "sales.view",
    "sales.create",
    "customers.view",
    "customers.manage",
  ],
};
