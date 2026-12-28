import { siteConfig } from "@/config/site";

const TOKEN_KEY = "pharmacy_token";

/**
 * The cookie is only a presence flag used by proxy.ts for optimistic
 * redirects. Real authorization MUST be enforced by the backend.
 */
export function setAuthSession(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  document.cookie = `${siteConfig.authCookie}=1; path=/; max-age=${60 * 60 * 12}; SameSite=Lax`;
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  document.cookie = `${siteConfig.authCookie}=; path=/; max-age=0`;
}
