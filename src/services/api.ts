import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'gcc_auth_token';

function resolveApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_URL;
  if (typeof raw === 'string' && raw.trim() !== '') {
    return raw.trim().replace(/\/+$/, '');
  }
  if (import.meta.env.DEV) {
    return 'http://localhost:3000/api';
  }
  throw new Error(
    'VITE_API_URL não definido. Crie um arquivo .env na pasta frontend (veja .env.example).',
  );
}

const baseURL = resolveApiBaseUrl();

export const apiBaseUrl = baseURL;

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  const url = config.url ?? '';
  if (token && !url.includes('/auth/login')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const requestUrl = String(error.config?.url ?? '');
      if (status === 401 && !requestUrl.includes('/auth/login')) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  },
);
