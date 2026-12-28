import type { AuthResponse, LoginPayload, User } from "@/types";
import { http } from "./http";

/**
 * Auth API contract
 * POST /auth/login            body: LoginPayload        → AuthResponse
 * POST /auth/logout                                     → void
 * GET  /auth/me                                         → User
 * POST /auth/forgot-password  body: { email }           → { message }
 */
export interface AuthService {
  login(payload: LoginPayload): Promise<AuthResponse>;
  logout(): Promise<void>;
  me(): Promise<User>;
  forgotPassword(email: string): Promise<{ message: string }>;
}

const authApi: AuthService = {
  login: (payload) => http.post<AuthResponse>("/auth/login", payload),
  logout: () => http.post<void>("/auth/logout"),
  me: () => http.get<User>("/auth/me"),
  forgotPassword: (email) => http.post<{ message: string }>("/auth/forgot-password", { email }),
};

export const authService: AuthService = authApi;
