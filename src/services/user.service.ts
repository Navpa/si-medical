import type { CreateUserPayload, RolePermissions, User } from "@/types";
import { http } from "./http";

export type UpdateUserPayload = Omit<CreateUserPayload, "password">;

/**
 * Users & roles API contract (admin only — enforce on backend)
 * GET    /users                         → User[]
 * POST   /users     body: CreateUserPayload → User
 * PUT    /users/:id body: UpdateUserPayload → User
 * DELETE /users/:id                     → void
 * GET    /roles/permissions             → RolePermissions
 * PUT    /roles/permissions body: RolePermissions → RolePermissions
 */
export interface UserService {
  list(): Promise<User[]>;
  create(payload: CreateUserPayload): Promise<User>;
  update(id: string, payload: UpdateUserPayload): Promise<User>;
  remove(id: string): Promise<void>;
  getRolePermissions(): Promise<RolePermissions>;
  updateRolePermissions(payload: RolePermissions): Promise<RolePermissions>;
}

const userApi: UserService = {
  list: () => http.get<User[]>("/users"),
  create: (payload) => http.post<User>("/users", payload),
  update: (id, payload) => http.put<User>(`/users/${id}`, payload),
  remove: (id) => http.delete(`/users/${id}`),
  getRolePermissions: () => http.get<RolePermissions>("/roles/permissions"),
  updateRolePermissions: (payload) => http.put<RolePermissions>("/roles/permissions", payload),
};

export const userService: UserService = userApi;
