export interface DashboardStats {
  totalMedicines: number;
  totalStockQuantity: number;
  todaySales: number;
  todaySalesCount: number;
  todayPurchases: number;
  todayPurchasesCount: number;
  lowStockCount: number;
  expiringCount: number;
}

export interface MonthlyAmount {
  month: string;
  amount: number;
}

export interface RecentTransaction {
  id: string;
  type: "sale" | "purchase";
  reference: string;
  party: string;
  amount: number;
  createdAt: string;
}

export interface TopSellingMedicine {
  medicineId: string;
  name: string;
  quantitySold: number;
  revenue: number;
}

export interface DashboardData {
  stats: DashboardStats;
  monthlySales: MonthlyAmount[];
  monthlyPurchases: MonthlyAmount[];
  recentTransactions: RecentTransaction[];
  topSelling: TopSellingMedicine[];
}

export interface AppNotification {
  id: string;
  type: "low_stock" | "expiry" | "expired" | "system";
  title: string;
  message: string;
  href: string;
  read: boolean;
  createdAt: string;
}
