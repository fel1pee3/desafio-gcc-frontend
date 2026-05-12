import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const variantClass =
    variant === 'ghost'
      ? styles.ghost
      : variant === 'danger'
        ? styles.danger
        : styles.primary;

  return (
    <button
      type={type}
      className={`${styles.button} ${variantClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
