import { IconMoon, IconSun } from '../../../assets/icons';
import { useTheme } from '../../../hooks/useTheme';
import { Button } from '../Button/Button';
import styles from './AuthThemeToggle.module.css';

export function AuthThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      type="button"
      className={styles.btn}
      onClick={toggleTheme}
      aria-label={
        theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
      }
    >
      {theme === 'dark' ? <IconSun /> : <IconMoon />}
    </Button>
  );
}
