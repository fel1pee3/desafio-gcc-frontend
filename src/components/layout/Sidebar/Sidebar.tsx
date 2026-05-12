import { NavLink } from 'react-router-dom';
import { IconOrders, IconUsers } from '../../../assets/icons';
import styles from './Sidebar.module.css';

interface SidebarProps {
  open: boolean;
  onNavigate: () => void;
}

export function Sidebar({ open, onNavigate }: SidebarProps) {
  return (
    <>
      <aside
        className={`${styles.sidebar} ${open ? styles.open : ''}`}
        aria-label="Navegação principal"
      >
        <nav className={styles.nav}>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`.trim()
            }
            onClick={onNavigate}
          >
            <span className={styles.icon}>
              <IconUsers />
            </span>
            Usuários
          </NavLink>
          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`.trim()
            }
            onClick={onNavigate}
          >
            <span className={styles.icon}>
              <IconOrders />
            </span>
            Pedidos
          </NavLink>
        </nav>
      </aside>
      <button
        type="button"
        className={`${styles.backdrop} ${open ? styles.backdropVisible : ''}`}
        aria-label="Fechar menu"
        onClick={onNavigate}
      />
    </>
  );
}
