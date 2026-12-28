import type { Category } from "@/types";
import { http } from "./http";

export type CategoryPayload = Pick<Category, "name" | "description" | "status">;

/**
 * Category API contract
 * GET    /categories                         → Category[]
 * POST   /categories      body: CategoryPayload → Category
 * PUT    /categories/:id  body: CategoryPayload → Category
 * DELETE /categories/:id                     → void (409 if medicines are linked)
 */
export interface CategoryService {
  list(): Promise<Category[]>;
  create(payload: CategoryPayload): Promise<Category>;
  update(id: string, payload: CategoryPayload): Promise<Category>;
  remove(id: string): Promise<void>;
}

const categoryApi: CategoryService = {
  list: () => http.get<Category[]>("/categories"),
  create: (payload) => http.post<Category>("/categories", payload),
  update: (id, payload) => http.put<Category>(`/categories/${id}`, payload),
  remove: (id) => http.delete(`/categories/${id}`),
};

export const categoryService: CategoryService = categoryApi;
