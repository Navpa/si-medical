import type { NotificationSettings, ProfileSettings, StoreSettings, TaxSettings } from "@/types";
import { http } from "./http";

/**
 * Settings API contract
 * GET/PUT /settings/store           ↔ StoreSettings
 * GET/PUT /settings/tax             ↔ TaxSettings
 * GET/PUT /settings/notifications   ↔ NotificationSettings
 * PUT     /auth/profile             body: ProfileSettings → ProfileSettings
 * PUT     /auth/password            body: { currentPassword, newPassword } → void
 */
export interface SettingsService {
  getStore(): Promise<StoreSettings>;
  updateStore(payload: StoreSettings): Promise<StoreSettings>;
  getTax(): Promise<TaxSettings>;
  updateTax(payload: TaxSettings): Promise<TaxSettings>;
  getNotifications(): Promise<NotificationSettings>;
  updateNotifications(payload: NotificationSettings): Promise<NotificationSettings>;
  updateProfile(payload: ProfileSettings): Promise<ProfileSettings>;
  changePassword(payload: { currentPassword: string; newPassword: string }): Promise<void>;
}

const settingsApi: SettingsService = {
  getStore: () => http.get<StoreSettings>("/settings/store"),
  updateStore: (payload) => http.put<StoreSettings>("/settings/store", payload),
  getTax: () => http.get<TaxSettings>("/settings/tax"),
  updateTax: (payload) => http.put<TaxSettings>("/settings/tax", payload),
  getNotifications: () => http.get<NotificationSettings>("/settings/notifications"),
  updateNotifications: (payload) => http.put<NotificationSettings>("/settings/notifications", payload),
  updateProfile: (payload) => http.put<ProfileSettings>("/auth/profile", payload),
  changePassword: (payload) => http.put<void>("/auth/password", payload),
};

export const settingsService: SettingsService = settingsApi;
