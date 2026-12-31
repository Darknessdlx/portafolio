'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';

const SESSION_KEY = 'bb-intro-seen';

let cachedShouldPlay: boolean | null = null;

function computeShouldPlayOnce(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedShouldPlay !== null) return cachedShouldPlay;

  try {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) {
      cachedShouldPlay = false;
      return false;
    }

    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    cachedShouldPlay = !alreadySeen;
    return cachedShouldPlay;
  } catch {
    cachedShouldPlay = false;
    return false;
  }
}

const emptySubscribe = () => () => {};

function getServerFalse(): boolean {
  return false;
}

export function IntroPreloader() {
  const shouldPlay = useSyncExternalStore(
    emptySubscribe,
    computeShouldPlayOnce,
    getServerFalse
  );
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'gone'>('visible');

  useEffect(() => {
    if (!shouldPlay) return;

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 520);

    const doneTimer = window.setTimeout(() => {
      setPhase('gone');
    }, 860);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [shouldPlay]);

  if (!shouldPlay || phase === 'gone') {
    return null;
  }

  const isExiting = phase === 'exiting';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'no-print fixed inset-0 z-[70] flex items-center justify-center bg-black px-6',
        'transition-[opacity,transform] duration-300 ease-[var(--ease-out)]',
        isExiting
          ? 'pointer-events-none scale-[1.03] opacity-0'
          : 'pointer-events-auto scale-100 opacity-100'
      )}
    >
      <div className="flex w-full max-w-[540px] flex-col items-center gap-4">
        {/* Top flanking micro-metadata */}
        <div className="flex w-full items-center justify-between px-1 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
          <span>PUE, MX</span>
          <span>FULL-STACK &amp; AI</span>
          <span>TOP 30 AWS</span>
        </div>

        {/* Centered rounded obsidian viewport frame with indigo specular shimmer */}
        <div
          className={cn(
            'relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#06060b]',
            'shadow-[0_0_90px_rgba(79,70,229,0.28)]',
            'transition-transform duration-300 ease-[var(--ease-out)]',
            isExiting ? 'scale-[1.06]' : 'scale-100'
          )}
        >
          {/* Specular obsidian-indigo radial sweep */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 60% at 24% 18%, rgba(99, 102, 241, 0.34) 0%, rgba(18, 11, 56, 0.22) 38%, rgba(6, 6, 11, 0) 72%), radial-gradient(ellipse 65% 50% at 82% 84%, rgba(129, 140, 248, 0.24) 0%, rgba(0, 0, 0, 0) 68%)',
            }}
          />

          {/* Glossy diagonal edge sheen */}
          <div
            className="pointer-events-none absolute -inset-x-12 top-1/2 h-px -translate-y-1/2 -rotate-12 opacity-60"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(129, 140, 248, 0.35) 35%, rgba(255, 255, 255, 0.78) 50%, rgba(79, 70, 229, 0.35) 65%, transparent 100%)',
            }}
          />

          {/* Monumental Instrument Serif mark */}
          <div className="relative z-10 flex flex-col items-center text-white select-none">
            <span className="editorial-display -translate-x-4 text-[clamp(3rem,8vw,4.75rem)]">
              Bryan
            </span>
            <span className="editorial-display translate-x-6 text-[clamp(3rem,8vw,4.75rem)] italic text-white/95">
              Benitez
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
