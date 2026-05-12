import axios from 'axios';

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string | string[] }
      | undefined;
    const msg = data?.message;
    if (Array.isArray(msg)) {
      return msg.join(', ');
    }
    if (typeof msg === 'string') {
      return msg;
    }
    if (error.response?.status === 403) {
      return 'Acesso negado.';
    }
    if (error.response?.status === 401) {
      return 'Credenciais inválidas.';
    }
  }
  return 'Erro inesperado. Tente novamente.';
}
