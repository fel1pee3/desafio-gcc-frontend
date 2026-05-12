import type { ReactNode, TdHTMLAttributes } from 'react';
import styles from './Table.module.css';

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className={styles.scroll}>
      <table className={styles.table}>{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className={styles.thead}>{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children }: { children: ReactNode }) {
  return <tr className={styles.tr}>{children}</tr>;
}

export function TableHeaderCell({ children }: { children: ReactNode }) {
  return <th className={styles.th}>{children}</th>;
}

export function TableCell({
  children,
  ...rest
}: { children: ReactNode } & TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={styles.td} {...rest}>
      {children}
    </td>
  );
}
