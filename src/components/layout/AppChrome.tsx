'use client';

import type { ReactNode } from 'react';
import { useNavigation } from '@/context/NavigationContext';
import { Header } from '@/components/navigation/Header';
import { SpatialMenu } from '@/components/navigation/SpatialMenu';
import { IntroPreloader } from '@/components/three/IntroPreloader';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { cn } from '@/lib/utils';

export function AppChrome({ children }: { children: ReactNode }) {
  const { isMenuOpen } = useNavigation();

  return (
    <>
      <IntroPreloader />
      <Header />
      <SpatialMenu />
      <CustomCursor />

      <div
        inert={isMenuOpen || undefined}
        aria-hidden={isMenuOpen || undefined}
        className={cn(
          'min-h-screen origin-center transition-[transform,opacity] duration-300 ease-[var(--ease-out)]',
          isMenuOpen
            ? 'pointer-events-none opacity-40 select-none'
            : 'opacity-100'
        )}
        style={isMenuOpen ? { transform: 'scale(0.97)' } : undefined}
      >
        {children}
      </div>
    </>
  );
}
