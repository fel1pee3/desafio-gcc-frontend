import axios from 'axios';
import { type FormEvent, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthBeamsLayout } from '@/components/ui/AuthBeamsLayout';
import { AuthThemeToggle } from '../../components/ui/AuthThemeToggle/AuthThemeToggle';
import { Button } from '../../components/ui/Button/Button';
import { Input } from '../../components/ui/Input/Input';
import { useAuth } from '../../hooks/useAuth';
import { apiBaseUrl } from '../../services/api';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from './Login.module.css';

interface LoginLocationState {
  registeredMessage?: string;
}

export function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const registeredMessage =
    (location.state as LoginLocationState | null)?.registeredMessage ?? null;

  const [loginField, setLoginField] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isAuthenticated) {
    return <Navigate to="/users" replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(loginField.trim(), password);
      navigate('/users', { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        if (status === 401 || status === 403) {
          setError(getApiErrorMessage(err));
        } else {
          setError(getApiErrorMessage(err));
        }
      } else {
        setError('Erro inesperado. Tente novamente.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthBeamsLayout variant="narrow" themeToggle={<AuthThemeToggle />}>
      <div className={styles.card}>
        <h1 className={styles.title}>Entrar</h1>
        <p className={styles.subtitle}>
          Use seu login e senha cadastrados na API.
        </p>
        {registeredMessage ? (
          <p className={styles.successBanner} role="status">
            {registeredMessage}
          </p>
        ) : null}
        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="Login"
            name="login"
            autoComplete="username"
            value={loginField}
            onChange={(e) => setLoginField(e.target.value)}
            placeholder="Digite seu usuário"
            required
          />
          <Input
            label="Senha"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Digite sua senha"
            required
          />
          {error ? <p className={styles.inlineError}>{error}</p> : null}
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Entrando…' : 'Entrar'}
          </Button>
        </form>
        <p className={styles.footer}>
          Não tem conta?{' '}
          <Link className={styles.footerLink} to="/cadastro">
            Cadastre-se
          </Link>
        </p>
        <p className={styles.hint}>
          API base:{' '}
          <code className={styles.code}>{apiBaseUrl}</code>
        </p>
      </div>
    </AuthBeamsLayout>
  );
}
