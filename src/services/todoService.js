import { api } from "@/lib/apiClient";

export async function listTodos() {
  const { data } = await api.get("/todos");
  return data.data;
}

export async function getTodo(id) {
  const { data } = await api.get(`/todos/${id}`);
  return data.data;
}

export async function createTodo(payload) {
  const { data } = await api.post("/todos", payload);
  return data.data;
}

export async function updateTodo(id, payload) {
  const { data } = await api.put(`/todos/${id}`, payload);
  return data.data;
}

export async function deleteTodo(id) {
  await api.delete(`/todos/${id}`);
}
