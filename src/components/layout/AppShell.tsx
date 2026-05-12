import { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Header } from './Header/Header';
import { PageWrapper } from './PageWrapper/PageWrapper';
import { Sidebar } from './Sidebar/Sidebar';
import styles from './AppShell.module.css';

export function AppShell() {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={styles.root}>
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <div className={styles.body}>
        <Sidebar open={sidebarOpen} onNavigate={closeSidebar} />
        <PageWrapper>
          <Outlet />
        </PageWrapper>
      </div>
    </div>
  );
}
