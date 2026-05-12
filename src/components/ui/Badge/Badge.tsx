import styles from './Badge.module.css';

interface BadgeProps {
  active: boolean;
}

export function Badge({ active }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${active ? styles.on : styles.off}`}>
      {active ? 'Ativo' : 'Inativo'}
    </span>
  );
}
