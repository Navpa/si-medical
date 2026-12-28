import type { AppNotification, DashboardData } from "@/types";
import { http } from "./http";

/**
 * Dashboard API contract
 * GET   /dashboard                    → DashboardData
 * GET   /notifications                → AppNotification[]
 * PATCH /notifications/read-all       → void
 */
export interface DashboardService {
  getDashboard(): Promise<DashboardData>;
  getNotifications(): Promise<AppNotification[]>;
  markAllNotificationsRead(): Promise<void>;
}

const dashboardApi: DashboardService = {
  getDashboard: () => http.get<DashboardData>("/dashboard"),
  getNotifications: () => http.get<AppNotification[]>("/notifications"),
  markAllNotificationsRead: () => http.patch<void>("/notifications/read-all"),
};

export const dashboardService: DashboardService = dashboardApi;
