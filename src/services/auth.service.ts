import { api } from './api';

export async function loginRequest(
  login: string,
  password: string,
): Promise<{ access_token: string }> {
  const { data } = await api.post<{ access_token: string }>('/auth/login', {
    login,
    password,
  });
  return data;
}
