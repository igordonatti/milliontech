import { api } from "./api";
import type { Client, ClientPayload } from "../types/client";

export async function login(username: string, password: string) {
  const response = await api.post<{ token: string }>("/login", {
    username,
    password,
  });
  return response.data.token;
}

export async function listClients() {
  const response = await api.get<Client[]>("/clients");
  return response.data;
}

export async function getClientById(id: string) {
  const response = await api.get<Client>(`/clients/${id}`);
  return response.data;
}

export async function createClient(payload: ClientPayload) {
  const response = await api.post<Client>("/clients", payload);
  return response.data;
}

export async function updateClient(id: string, payload: Partial<ClientPayload>) {
  const response = await api.put<Client>(`/clients/${id}`, payload);
  return response.data;
}

export async function deleteClient(id: string) {
  await api.delete(`/clients/${id}`);
}
