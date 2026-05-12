import type { ReactNode } from 'react';
import styles from './PageWrapper.module.css';

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <main className={styles.main}>
      <div className={`${styles.inner} fadePage`}>{children}</div>
    </main>
  );
}
