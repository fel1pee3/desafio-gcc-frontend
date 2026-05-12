import type { InputHTMLAttributes } from 'react';
import { useState } from 'react';
import { IconEye, IconEyeOff } from '../../../assets/icons';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  /** Quando `type="password"`, exibe botão de mostrar/ocultar (padrão: true). Use `false` para desativar. */
  passwordToggle?: boolean;
}

export function Input({
  label,
  error,
  id,
  className = '',
  type = 'text',
  passwordToggle,
  ...rest
}: InputProps) {
  const inputId = id ?? rest.name;
  const showPwToggle = type === 'password' && passwordToggle !== false;
  const [pwVisible, setPwVisible] = useState(false);
  const effectiveType =
    showPwToggle && pwVisible ? 'text' : type;

  return (
    <div className={`${styles.wrapper} ${className}`.trim()}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      {showPwToggle ? (
        <div className={styles.inputWrap}>
          <input
            className={`${styles.input} ${styles.inputWithToggle}`}
            id={inputId}
            type={effectiveType}
            {...rest}
          />
          <button
            type="button"
            tabIndex={0}
            className={styles.toggleBtn}
            aria-label={pwVisible ? 'Ocultar senha' : 'Mostrar senha'}
            aria-pressed={pwVisible}
            onMouseDown={(e) => {
              e.preventDefault();
            }}
            onClick={() => {
              setPwVisible((v) => !v);
            }}
          >
            {pwVisible ? <IconEyeOff /> : <IconEye />}
          </button>
        </div>
      ) : (
        <input className={styles.input} id={inputId} type={type} {...rest} />
      )}
      {error ? <span className={styles.error}>{error}</span> : null}
    </div>
  );
}
