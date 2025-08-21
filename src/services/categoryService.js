import { api } from "@/lib/apiClient";

export async function listCategories() {
  const { data } = await api.get("/categories");
  return data.data;
}

export async function createCategory(name) {
  const { data } = await api.post("/categories", { name });
  return data.data;
}

export async function updateCategory(id, name) {
  const { data } = await api.put(`/categories/${id}`, { name });
  return data.data;
}

export async function deleteCategory(id) {
  await api.delete(`/categories/${id}`);
}
