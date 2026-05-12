import { Navigate } from 'react-router-dom';
import { AuthBeamsLayout } from '@/components/ui/AuthBeamsLayout';
import { AuthThemeToggle } from '../../components/ui/AuthThemeToggle/AuthThemeToggle';
import { useAuth } from '../../hooks/useAuth';
import { UserForm } from '../Users/UserForm';
import styles from '../Login/Login.module.css';

export function PublicRegister() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/users" replace />;
  }

  return (
    <AuthBeamsLayout variant="wide" themeToggle={<AuthThemeToggle />}>
      <div className={styles.cardWide}>
        <UserForm variant="public" />
      </div>
    </AuthBeamsLayout>
  );
}
