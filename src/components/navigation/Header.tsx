'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Moon, Sun, X } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { useNavigation } from '@/context/NavigationContext';
import { useTheme } from '@/context/ThemeContext';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

type ScrollBand = 'top' | 'scrolled-hero' | 'scrolled-body';

// --- External store for Puebla live clock (client-only, zero SSR mismatch) ---
let clockValue = '';
let clockTimer: number | null = null;
const clockListeners = new Set<() => void>();

function formatPueblaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: profile.timezone || 'America/Mexico_City',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

function updateClockSnapshot() {
  const next = formatPueblaTime();
  if (next !== clockValue) {
    clockValue = next;
    clockListeners.forEach((listener) => listener());
  }
}

function subscribePueblaClock(callback: () => void): () => void {
  clockListeners.add(callback);
  if (typeof window !== 'undefined' && clockTimer === null) {
    clockValue = formatPueblaTime();
    clockTimer = window.setInterval(updateClockSnapshot, 15000);
  }
  return () => {
    clockListeners.delete(callback);
    if (clockListeners.size === 0 && clockTimer !== null) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

function getPueblaClockSnapshot(): string {
  if (typeof window === 'undefined') return '';
  if (!clockValue) {
    clockValue = formatPueblaTime();
  }
  return clockValue;
}

function getServerClockSnapshot(): string {
  return '';
}

// --- External store for scroll morphing band ---
function subscribeScrollBand(callback: () => void): () => void {
  window.addEventListener('scroll', callback, { passive: true });
  window.addEventListener('resize', callback, { passive: true });
  return () => {
    window.removeEventListener('scroll', callback);
    window.removeEventListener('resize', callback);
  };
}

function getScrollBandSnapshot(): ScrollBand {
  if (typeof window === 'undefined') return 'top';
  const y = window.scrollY;
  if (y <= 40) return 'top';
  if (y < Math.max(window.innerHeight - 68, 320)) return 'scrolled-hero';
  return 'scrolled-body';
}

function getServerScrollBandSnapshot(): ScrollBand {
  return 'top';
}

export function Header() {
  const pathname = usePathname();
  const { isMenuOpen, toggleMenu, closeMenu } = useNavigation();
  const { locale, toggleLocale } = useLocale();
  const { isDark, toggleTheme } = useTheme();

  const pueblaTime = useSyncExternalStore(
    subscribePueblaClock,
    getPueblaClockSnapshot,
    getServerClockSnapshot
  );

  const scrollBand = useSyncExternalStore(
    subscribeScrollBand,
    getScrollBandSnapshot,
    getServerScrollBandSnapshot
  );

  const isScrolled = scrollBand !== 'top' && !isMenuOpen;
  const isOverDarkHero =
    pathname === '/' &&
    (scrollBand === 'top' || scrollBand === 'scrolled-hero');

  // Determine active ink polarity:
  // - Menu open => pure white SpatialMenu => dark ink
  // - Dark theme or currently over pure-black Metalab hero => white ink
  // - Light theme on light page surface => dark ink
  const useLightInk = !isMenuOpen && (isDark || isOverDarkHero);

  const menuLabel = isMenuOpen
    ? locale === 'es'
      ? 'Cerrar'
      : 'Close'
    : locale === 'es'
      ? 'Menú'
      : 'Menu';

  const nextLocaleLabel =
    locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español';

  const nextThemeLabel = isDark
    ? locale === 'es'
      ? 'Cambiar a modo claro'
      : 'Switch to light mode'
    : locale === 'es'
      ? 'Cambiar a modo oscuro'
      : 'Switch to dark mode';

  const contactAriaLabel =
    locale === 'es' ? 'Ir a contacto' : 'Go to contact page';

  return (
    <header
      className={cn(
        'no-print pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center',
        'transition-[padding] duration-300 ease-[var(--ease-out)]',
        isScrolled ? 'px-3 pt-3 sm:px-4' : 'px-0 pt-0'
      )}
    >
      <div
        className={cn(
          'pointer-events-auto relative grid w-full grid-cols-[1fr_auto_1fr] items-center',
          'transition-[max-width,background-color,border-color,color,border-radius,box-shadow,padding,height] duration-300 ease-[var(--ease-out)]',
          isScrolled
            ? cn(
                'h-[46px] max-w-[700px] rounded-full border px-2.5 backdrop-blur-xl sm:px-3.5',
                useLightInk
                  ? 'border-white/15 bg-neutral-900/75 text-white shadow-[0_14px_40px_rgba(0,0,0,0.48)]'
                  : 'border-black/12 bg-white/82 text-[#0A0A0A] shadow-[0_12px_32px_rgba(0,0,0,0.08)]'
              )
            : cn(
                'h-[54px] max-w-full rounded-none border-b border-transparent px-4 sm:px-6',
                isMenuOpen
                  ? 'bg-transparent text-[#0A0A0A]'
                  : useLightInk
                    ? 'bg-transparent text-white'
                    : 'bg-transparent text-[#0A0A0A]'
              )
        )}
      >
        {/* Left: Menu / Close pill */}
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="spatial-navigation-menu"
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full text-[12px] font-medium tracking-[-0.01em]',
              'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]',
              isMenuOpen
                ? 'border border-[#0A0A0A] bg-white px-3.5 py-1.5 text-[#0A0A0A] hover:bg-neutral-100'
                : isScrolled
                  ? cn(
                      'border border-transparent px-3 py-1.5',
                      useLightInk
                        ? 'bg-white/[0.08] text-white hover:border-white/30 hover:bg-white/[0.15]'
                        : 'bg-black/[0.06] text-[#0A0A0A] hover:border-black/25 hover:bg-black/[0.11]'
                    )
                  : cn(
                      'border px-3.5 py-1.5 backdrop-blur-md',
                      useLightInk
                        ? 'border-white/15 bg-white/[0.10] text-white hover:border-white hover:bg-white/[0.16]'
                        : 'border-black/14 bg-black/[0.05] text-[#0A0A0A] hover:border-black/80 hover:bg-black/[0.10]'
                    )
            )}
          >
            <span>{menuLabel}</span>
            {isMenuOpen ? (
              <X className="h-3.5 w-3.5 stroke-[1.8]" aria-hidden="true" />
            ) : null}
          </button>
        </div>

        {/* Center: Clean Bryan Benitez wordmark */}
        <div className="flex items-center justify-center">
          <Link
            href="/"
            onClick={closeMenu}
            className={cn(
              'whitespace-nowrap text-[15px] font-medium tracking-[-0.025em] sm:text-[17px]',
              'transition-[opacity,transform] duration-150 ease-[var(--ease-out)] hover:opacity-80 active:scale-[0.98]'
            )}
          >
            {profile.name}
          </Link>
        </div>

        {/* Right: Puebla live clock + ES|EN + Theme toggle + Circular Mail */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2">
          {/* Live Puebla clock (hydrated client-only) */}
          <span
            aria-label={
              locale === 'es' ? 'Hora actual en Puebla' : 'Current time in Puebla'
            }
            className={cn(
              'hidden font-mono text-[11px] tracking-[0.03em] tabular-nums md:inline-flex md:items-center md:gap-1',
              isScrolled ? 'lg:inline-flex md:hidden' : 'md:inline-flex',
              useLightInk ? 'text-white/75' : 'text-black/65'
            )}
          >
            <span className="opacity-75">{profile.cityCode}</span>
            <span className="min-w-[54px] text-right">
              {pueblaTime || '\u00A0'}
            </span>
          </span>

          {/* ES | EN instant switcher */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={nextLocaleLabel}
            className={cn(
              'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border px-2 font-mono text-[10px] tracking-[0.06em] uppercase',
              'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]',
              useLightInk
                ? 'border-white/15 bg-white/[0.06] text-white/70 hover:border-white/50 hover:text-white'
                : 'border-black/14 bg-black/[0.04] text-black/65 hover:border-black/60 hover:text-black'
            )}
          >
            <span
              className={cn(
                locale === 'es'
                  ? useLightInk
                    ? 'font-semibold text-white'
                    : 'font-semibold text-black'
                  : 'opacity-45'
              )}
            >
              ES
            </span>
            <span className="opacity-35" aria-hidden="true">
              |
            </span>
            <span
              className={cn(
                locale === 'en'
                  ? useLightInk
                    ? 'font-semibold text-white'
                    : 'font-semibold text-black'
                  : 'opacity-45'
              )}
            >
              EN
            </span>
          </button>

          {/* Dark / Light theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
            className={cn(
              'inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border',
              'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.95]',
              useLightInk
                ? 'border-white/15 bg-white/[0.06] text-white/85 hover:border-white/55 hover:bg-white/[0.14]'
                : 'border-black/14 bg-black/[0.04] text-[#0A0A0A] hover:border-black/65 hover:bg-black/[0.09]'
            )}
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 stroke-[1.8]" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 stroke-[1.8]" aria-hidden="true" />
            )}
          </button>

          {/* Circular Mail CTA linking to /contact */}
          <Link
            href="/contact"
            onClick={closeMenu}
            aria-label={contactAriaLabel}
            title={contactAriaLabel}
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center rounded-full border',
              'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.95]',
              useLightInk
                ? 'border-white/20 bg-white/[0.10] text-white hover:border-white hover:bg-white hover:text-black'
                : 'border-black/15 bg-black/[0.06] text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
            )}
          >
            <Mail className="h-3.5 w-3.5 stroke-[1.8]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
