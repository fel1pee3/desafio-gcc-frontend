import type { CreateUserDTO, UpdateUserDTO, User } from '../types/user';
import { api } from './api';

export async function fetchUsers(): Promise<User[]> {
  const { data } = await api.get<User[]>('/users');
  return data;
}

export async function fetchUserById(id: string): Promise<User> {
  const { data } = await api.get<User>(`/users/${id}`);
  return data;
}

export async function createUser(body: CreateUserDTO): Promise<User> {
  const { data } = await api.post<User>('/users', body);
  return data;
}

export async function updateUser(
  id: string,
  body: UpdateUserDTO,
): Promise<User> {
  const { data } = await api.patch<User>(`/users/${id}`, body);
  return data;
}

export async function deleteUser(id: string): Promise<{ message: string }> {
  const { data } = await api.delete<{ message: string }>(`/users/${id}`);
  return data;
}
