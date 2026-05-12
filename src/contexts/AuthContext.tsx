import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loginRequest } from '../services/auth.service';
import { TOKEN_STORAGE_KEY } from '../services/api';
import { decodeJwtPayload } from '../utils/jwt';

interface AuthContextValue {
  token: string | null;
  loggedLogin: string | null;
  isAuthenticated: boolean;
  login: (loginField: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY),
  );

  const loggedLogin = useMemo(() => {
    if (!token) {
      return null;
    }
    return decodeJwtPayload(token)?.login ?? null;
  }, [token]);

  const login = useCallback(async (loginField: string, password: string) => {
    const { access_token } = await loginRequest(loginField, password);
    localStorage.setItem(TOKEN_STORAGE_KEY, access_token);
    setToken(access_token);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      loggedLogin,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, loggedLogin, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return ctx;
}
