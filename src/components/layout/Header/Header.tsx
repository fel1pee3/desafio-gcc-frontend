import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { ConfirmModal } from '../../ui/Modal/ConfirmModal';
import { IconMenu, IconMoon, IconSun } from '../../../assets/icons';
import { useAuth } from '../../../hooks/useAuth';
import { useTheme } from '../../../hooks/useTheme';
import styles from './Header.module.css';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { loggedLogin, logout } = useAuth();
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Abrir menu"
          onClick={onMenuClick}
        >
          <IconMenu />
        </button>
        <span className={styles.logo}>Projeto Grupo Crede Consultoria</span>
      </div>
      <div className={styles.right}>
        <Button
          variant="ghost"
          className={styles.themeBtn}
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
          }
        >
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </Button>
        <span className={styles.user} title={loggedLogin ?? ''}>
          {loggedLogin ?? '—'}
        </span>
        <Button variant="ghost" type="button" onClick={() => setLogoutOpen(true)}>
          Sair
        </Button>
      </div>

      <ConfirmModal
        open={logoutOpen}
        title="Sair do sistema"
        message="Deseja encerrar a sessão? Você precisará fazer login novamente para acessar o painel."
        confirmText="Sair"
        cancelText="Cancelar"
        confirmVariant="primary"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          logout();
          setLogoutOpen(false);
        }}
      />
    </header>
  );
}
