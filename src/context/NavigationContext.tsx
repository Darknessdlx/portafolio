'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';

export interface ActivePreview {
  kind: 'project' | 'route' | 'signal';
  id: string;
  title?: string;
  subtitle?: string;
  image?: string;
  accentColor?: string;
}

export interface NavigationContextValue {
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
  activePreview: ActivePreview | null;
  setActivePreview: (preview: ActivePreview | null) => void;
  isScrollPaused: boolean;
  setScrollPaused: (paused: boolean) => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(
  undefined
);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const [previewState, setPreviewState] = useState<{
    preview: ActivePreview | null;
    path: string;
  }>({
    preview: null,
    path: pathname,
  });
  const [isScrollPaused, setIsScrollPaused] = useState(false);

  // Automatically derive closed/cleared state on route transitions without setState-in-effect
  const isMenuOpen = menuState.open && menuState.path === pathname;
  const activePreview =
    previewState.path === pathname ? previewState.preview : null;

  const setActivePreview = useCallback(
    (preview: ActivePreview | null) => {
      setPreviewState({ preview, path: pathname });
    },
    [pathname]
  );

  const setMenuOpen = useCallback(
    (open: boolean) => {
      setMenuState({ open, path: pathname });
      if (!open) {
        setPreviewState({ preview: null, path: pathname });
      }
    },
    [pathname]
  );

  const toggleMenu = useCallback(() => {
    setMenuState((prev) => {
      const currentlyOpen = prev.open && prev.path === pathname;
      const nextOpen = !currentlyOpen;
      if (!nextOpen) {
        setPreviewState({ preview: null, path: pathname });
      }
      return { open: nextOpen, path: pathname };
    });
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setMenuState({ open: false, path: pathname });
    setPreviewState({ preview: null, path: pathname });
  }, [pathname]);

  // Close spatial menu on Escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuState({ open: false, path: pathname });
        setPreviewState({ preview: null, path: pathname });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, pathname]);

  const value = useMemo<NavigationContextValue>(
    () => ({
      isMenuOpen,
      setMenuOpen,
      toggleMenu,
      closeMenu,
      activePreview,
      setActivePreview,
      isScrollPaused,
      setScrollPaused: setIsScrollPaused,
    }),
    [
      isMenuOpen,
      setMenuOpen,
      toggleMenu,
      closeMenu,
      activePreview,
      setActivePreview,
      isScrollPaused,
    ]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
