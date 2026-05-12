import type { ReactNode } from 'react';
import { BackgroundBeamsWithCollision } from '@/components/ui/background-beams-with-collision';

interface AuthBeamsLayoutProps {
  themeToggle: ReactNode;
  variant?: 'narrow' | 'wide';
  children: ReactNode;
}

export function AuthBeamsLayout({
  themeToggle,
  variant = 'narrow',
  children,
}: AuthBeamsLayoutProps) {
  const innerMax = variant === 'wide' ? 'max-w-3xl' : 'max-w-md';

  return (
    <div className="relative flex min-h-dvh w-full flex-col bg-white dark:bg-neutral-950">
      <div className="absolute right-4 top-4 z-30">{themeToggle}</div>
      <BackgroundBeamsWithCollision className="min-h-dvh w-full flex-1 rounded-none">
        <div
          className={`relative z-20 mx-auto flex min-h-dvh w-full flex-col items-center justify-center px-4 py-10 ${innerMax}`}
        >
          {children}
        </div>
      </BackgroundBeamsWithCollision>
    </div>
  );
}
