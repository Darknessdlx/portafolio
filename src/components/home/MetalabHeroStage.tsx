'use client';

import { useState, type FocusEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { profile } from '@/data/profile';
import { flagshipProjects } from '@/data/projects';
import { SculptureScene } from '@/components/three/SculptureScene';
import { ProjectPreviewLayer } from '@/components/home/ProjectPreviewLayer';
import { cn } from '@/lib/utils';

export function MetalabHeroStage() {
  const router = useRouter();
  const { locale, t } = useLocale();

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [mobileSelectedSlug, setMobileSelectedSlug] = useState<string | null>(
    null
  );

  const activeSlug = hoveredSlug ?? mobileSelectedSlug;
  const activeProject =
    flagshipProjects.find((project) => project.slug === activeSlug) ?? null;

  const [headlineLine1, headlineLine2] =
    profile.heroHeadlineLines[locale] ?? profile.heroHeadlineLines.es;

  const handleDesktopRailBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setHoveredSlug(null);
    }
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById('work');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  const handleMobilePillTap = (slug: string) => {
    if (mobileSelectedSlug === slug) {
      router.push(`/work/${slug}`);
      return;
    }
    setMobileSelectedSlug(slug);
  };

  return (
    <section
      aria-label={
        locale === 'es' ? 'Portada principal interactiva' : 'Interactive Hero Stage'
      }
      className="relative h-dvh min-h-[640px] w-full overflow-hidden bg-black text-white"
    >
      {/* Layer 0: Full-bleed procedural 3D obsidian-indigo centerpiece */}
      <SculptureScene
        dimmed={Boolean(activeProject)}
        accentColor={activeProject?.accentColor}
      />

      {/* Layer 1: Full-viewport 3-layout crossfading hover preview */}
      <ProjectPreviewLayer project={activeProject} />

      {/* Layer 2: Default Metalab Editorial Hero Overlay */}
      <div
        className={cn(
          'pointer-events-none relative z-10 flex h-full w-full flex-col justify-between px-5 pt-[74px] pb-24 sm:px-8 md:pb-16',
          'transition-[opacity,transform] duration-250 ease-[var(--ease-out)]',
          activeProject
            ? 'scale-[0.985] opacity-0'
            : 'scale-100 opacity-100'
        )}
      >
        {/* Upper-right compact neo-grotesque pitch + availability + ghost actions */}
        <div className="flex w-full justify-end pt-3 md:pt-[7vh] md:pr-[7vw] lg:pr-[11vw]">
          <div className="pointer-events-auto max-w-[34ch]">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10.5px] tracking-[0.04em] text-white/85">
                {t(profile.availability)}
              </span>
            </div>

            <p className="text-[15px] leading-[1.42] font-normal tracking-[-0.01em] text-white/90 sm:text-[16px]">
              {t(profile.heroSubtitle)}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12.5px]">
              <Link
                href="/cv"
                className="inline-flex items-center gap-1 rounded-full border border-white/16 bg-white/[0.07] px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:border-white hover:bg-white/[0.15] active:scale-[0.97]"
              >
                <span>CV ATS</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-white/70 underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white"
              >
                <span>{locale === 'es' ? 'Contacto' : 'Contact'}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Lower-center/right monumental staggered 2-line Instrument Serif H1 */}
        <div className="mb-10 flex w-full justify-start md:mb-6 md:pl-[230px] lg:pl-[270px]">
          <h1 className="editorial-display text-[clamp(3.35rem,8.2vw,7.2rem)] text-white">
            <span className="block">{headlineLine1}</span>
            <span className="block pl-[0.5em] sm:pl-[0.95em]">
              {headlineLine2}
            </span>
          </h1>
        </div>
      </div>

      {/* Layer 3A (Desktop): Left-rail vertical stack of Metalab frosted-glass pills */}
      <nav
        aria-label={
          locale === 'es'
            ? 'Proyectos destacados interactivos'
            : 'Interactive flagship projects'
        }
        onPointerLeave={() => setHoveredSlug(null)}
        onBlur={handleDesktopRailBlur}
        className="pointer-events-auto absolute top-1/2 left-5 z-20 hidden -translate-y-1/2 flex-col items-start gap-1.5 md:flex lg:left-7"
      >
        {flagshipProjects.map((project) => {
          const isActive = hoveredSlug === project.slug;
          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              onPointerEnter={() => setHoveredSlug(project.slug)}
              onFocus={() => setHoveredSlug(project.slug)}
              className={cn(
                'inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] leading-none backdrop-blur-md',
                'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]',
                isActive
                  ? 'border-white bg-black/55 text-white shadow-[0_0_24px_rgba(255,255,255,0.12)]'
                  : 'border-white/14 bg-white/[0.08] text-white/90 hover:border-white hover:bg-white/[0.15] hover:text-white'
              )}
            >
              {t(project.shortTitle)}
            </Link>
          );
        })}

        <Link
          href="/work"
          onPointerEnter={() => setHoveredSlug(null)}
          onFocus={() => setHoveredSlug(null)}
          className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/[0.08] px-3.5 py-1.5 text-[13px] leading-none text-white/85 backdrop-blur-md transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-white hover:bg-white/[0.16] hover:text-white active:scale-[0.97]"
        >
          <span>{locale === 'es' ? 'Todos' : 'All Work'}</span>
        </Link>
      </nav>

      {/* Layer 3B (Mobile < 768px): Horizontal scrollable pill rail with tap-to-preview + direct CTA */}
      <div className="pointer-events-auto absolute inset-x-0 bottom-14 z-20 flex flex-col gap-2.5 px-4 md:hidden">
        {activeProject ? (
          <div className="flex items-center justify-between gap-2 rounded-full border border-white/18 bg-black/80 px-3.5 py-1.5 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setMobileSelectedSlug(null)}
              aria-label={locale === 'es' ? 'Cerrar vista previa' : 'Close preview'}
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 active:scale-95"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="truncate text-[12px] text-white/85">
              {t(activeProject.title)}
            </span>
            <Link
              href={`/work/${activeProject.slug}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-black active:scale-[0.97]"
            >
              <span>{locale === 'es' ? 'Ver caso' : 'View case'}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        ) : null}

        <nav
          aria-label={
            locale === 'es' ? 'Selector móvil de proyectos' : 'Mobile project picker'
          }
          className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {flagshipProjects.map((project) => {
            const isSelected = mobileSelectedSlug === project.slug;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => handleMobilePillTap(project.slug)}
                aria-pressed={isSelected}
                className={cn(
                  'shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] leading-none backdrop-blur-md',
                  'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]',
                  isSelected
                    ? 'border-white bg-white text-black font-medium'
                    : 'border-white/15 bg-white/[0.08] text-white/90'
                )}
              >
                {t(project.shortTitle)}
              </button>
            );
          })}
          <Link
            href="/work"
            className="shrink-0 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-[12.5px] leading-none text-white/85 backdrop-blur-md active:scale-[0.97]"
          >
            {locale === 'es' ? 'Todos' : 'All Work'}
          </Link>
        </nav>
      </div>

      {/* Layer 4: Bottom bar micro-controls */}
      <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 flex items-center justify-between gap-3 sm:bottom-5 lg:inset-x-7">
        {/* Left: micro-signature */}
        <div className="pointer-events-auto flex items-center">
          <span className="hidden font-mono text-[10.5px] tracking-[0.14em] text-white/45 uppercase sm:inline">
            {profile.cityCode}, MX · {profile.handle}
          </span>
        </div>

        {/* Center: Animated scroll cue */}
        <button
          type="button"
          onClick={handleScrollDown}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 font-mono text-[10.5px] tracking-[0.08em] text-white/75 uppercase backdrop-blur-md transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-white/50 hover:text-white active:scale-[0.97]"
        >
          <span>Scroll</span>
          <ArrowDown
            className="h-3 w-3 animate-bounce motion-reduce:animate-none"
            aria-hidden="true"
          />
        </button>

        {/* Right: Discreet All Projects link */}
        <div className="pointer-events-auto flex items-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 font-mono text-[10.5px] text-white/85 backdrop-blur-md transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-white hover:bg-white/[0.16] hover:text-white active:scale-[0.97]"
          >
            <span>
              {locale === 'es' ? 'Todos los proyectos' : 'All Projects'}
            </span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
