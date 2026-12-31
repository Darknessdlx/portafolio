'use client';

import {
  Component,
  useCallback,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';

interface SculptureSceneProps {
  dimmed?: boolean;
  accentColor?: string;
}

const DynamicSculptureCanvas = dynamic(
  () => import('./SculptureCanvas').then((mod) => mod.SculptureCanvas),
  {
    ssr: false,
    loading: () => null,
  }
);

let cachedWebGLSupport: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    cachedWebGLSupport = Boolean(gl);
    if (gl && 'getExtension' in gl) {
      const loseContext = gl.getExtension('WEBGL_lose_context');
      loseContext?.loseContext();
    }
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

const emptySubscribe = () => () => {};

function getServerFalse(): boolean {
  return false;
}

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class SculptureErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to the pure-CSS obsidian sculpture without breaking the stage
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ObsidianFallback({ accentColor }: { accentColor?: string }) {
  const glowColor = accentColor || '#4F46E5';

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-black"
    >
      {/* Deep royal-indigo specular atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 68% 58% at 52% 46%, ${glowColor}33 0%, rgba(18, 11, 56, 0.28) 42%, rgba(0, 0, 0, 0) 76%)`,
        }}
      />

      {/* Sculptural glossy obsidian architectural SVG centerpiece */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="obsidian-ribbon-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#050509" />
            <stop offset="32%" stopColor="#1b1448" />
            <stop offset="48%" stopColor="#6366F1" />
            <stop offset="53%" stopColor="#E0E7FF" />
            <stop offset="60%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#030306" />
          </linearGradient>
          <linearGradient id="obsidian-ribbon-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#040407" />
            <stop offset="38%" stopColor="#261b66" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="54%" stopColor="#FFFFFF" />
            <stop offset="64%" stopColor="#1e164a" />
            <stop offset="100%" stopColor="#020205" />
          </linearGradient>
          <radialGradient id="obsidian-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#090814" />
            <stop offset="72%" stopColor="#030306" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
          <filter id="obsidian-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        {/* Ambient specular aura behind forms */}
        <ellipse
          cx="730"
          cy="430"
          rx="420"
          ry="280"
          fill={glowColor}
          opacity="0.16"
          filter="url(#obsidian-soft-glow)"
        />

        {/* Monumental intersecting obsidian ribbons */}
        <path
          d="M 80 290 C 310 210, 470 160, 560 -40 L 675 -40 C 595 215, 445 315, 115 415 Z"
          fill="url(#obsidian-ribbon-a)"
          opacity="0.96"
        />
        <path
          d="M 835 -40 C 930 175, 1085 270, 1470 365 L 1470 485 C 1030 375, 855 245, 725 -40 Z"
          fill="url(#obsidian-ribbon-b)"
          opacity="0.95"
        />
        <path
          d="M 165 565 C 470 485, 645 630, 760 940 L 620 940 C 520 695, 385 615, 140 675 Z"
          fill="url(#obsidian-ribbon-b)"
          opacity="0.92"
        />
        <path
          d="M 1465 510 C 1155 590, 1045 710, 995 940 L 870 940 C 920 655, 1075 510, 1465 405 Z"
          fill="url(#obsidian-ribbon-a)"
          opacity="0.92"
        />

        {/* Deep central negative space for monumental serif legibility */}
        <circle cx="720" cy="465" r="245" fill="url(#obsidian-core)" opacity="0.82" />

        {/* Razor-thin orbital specular rings */}
        <ellipse
          cx="720"
          cy="450"
          rx="490"
          ry="175"
          transform="rotate(-18 720 450)"
          fill="none"
          stroke="url(#obsidian-ribbon-a)"
          strokeWidth="2.5"
          opacity="0.55"
        />
        <ellipse
          cx="720"
          cy="450"
          rx="410"
          ry="130"
          transform="rotate(24 720 450)"
          fill="none"
          stroke="url(#obsidian-ribbon-b)"
          strokeWidth="1.5"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}

export function SculptureScene({
  dimmed = false,
  accentColor,
}: SculptureSceneProps) {
  const [contextLost, setContextLost] = useState(false);

  const canUseWebGL = useSyncExternalStore(
    emptySubscribe,
    detectWebGLSupport,
    getServerFalse
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalse
  );

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  const shouldRenderCanvas = canUseWebGL && !prefersReducedMotion && !contextLost;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-black',
        'transition-[opacity,transform] duration-300 ease-[var(--ease-out)]',
        dimmed ? 'scale-[1.03] opacity-[0.14]' : 'scale-100 opacity-100'
      )}
    >
      {/* Always keep pure-CSS obsidian sculpture underneath while WebGL streams in */}
      <ObsidianFallback accentColor={accentColor} />

      {shouldRenderCanvas ? (
        <div className="absolute inset-0">
          <SculptureErrorBoundary
            fallback={<ObsidianFallback accentColor={accentColor} />}
          >
            <DynamicSculptureCanvas
              dimmed={dimmed}
              accentColor={accentColor}
              onContextLost={handleContextLost}
            />
          </SculptureErrorBoundary>
        </div>
      ) : null}

      {/* Subtle vignette to preserve razor-sharp contrast for editorial serif & pills */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0, 0, 0, 0) 36%, rgba(0, 0, 0, 0.58) 100%)',
        }}
      />
    </div>
  );
}
