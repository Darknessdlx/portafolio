'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';

const FINE_POINTER_QUERY =
  '(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]';

function subscribeCursorEligibility(callback: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getCursorEligibilitySnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerFalse(): boolean {
  return false;
}

export function CustomCursor() {
  const isEnabled = useSyncExternalStore(
    subscribeCursorEligibility,
    getCursorEligibilitySnapshot,
    getServerFalse
  );

  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, {
    stiffness: 520,
    damping: 38,
    mass: 0.45,
  });
  const springY = useSpring(rawY, {
    stiffness: 520,
    damping: 38,
    mass: 0.45,
  });

  useEffect(() => {
    if (!isEnabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setIsVisible(true);

      const target = event.target;
      if (target instanceof Element) {
        setIsInteractive(Boolean(target.closest(INTERACTIVE_SELECTOR)));
      } else {
        setIsInteractive(false);
      }
    };

    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);
    const handlePointerLeave = () => {
      setIsVisible(false);
      setIsInteractive(false);
      setIsPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [isEnabled, rawX, rawY]);

  if (!isEnabled) {
    return null;
  }

  const dotScale = isPressed ? 0.78 : isInteractive ? 2.4 : 1;

  return (
    <motion.div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 left-0 z-[80] mix-blend-difference"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <div
        className={cn(
          'rounded-full bg-white',
          'h-2.5 w-2.5 transition-[transform,opacity] duration-150 ease-[var(--ease-out)]',
          isVisible ? 'opacity-95' : 'opacity-0'
        )}
        style={{
          transform: `translate(-50%, -50%) scale(${dotScale})`,
        }}
      />
    </motion.div>
  );
}
