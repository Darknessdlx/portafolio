'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLocale } from '@/context/LocaleContext';
import type { LocalizedText, ProjectCaseStudy } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface ProjectPreviewLayerProps {
  project: ProjectCaseStudy | null;
}

const CATEGORY_LABELS: Record<ProjectCaseStudy['category'], LocalizedText> = {
  'ai-cloud': { es: 'IA & Cloud', en: 'AI & Cloud' },
  saas: { es: 'SaaS & Web App', en: 'SaaS & Web App' },
  'desktop-mobile': { es: 'Desktop & Mobile', en: 'Desktop & Mobile' },
  enterprise: { es: 'Sistemas Empresariales', en: 'Enterprise Systems' },
};

function StudioCard({
  project,
  title,
  badgeText,
  visibilityLabel,
  className,
}: {
  project: ProjectCaseStudy;
  title: string;
  badgeText?: string;
  visibilityLabel: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0A0A0D] ring-1 ring-white/14 shadow-[0_32px_90px_rgba(0,0,0,0.85)]',
        className
      )}
    >
      <Image
        src={project.image}
        alt={title}
        fill
        sizes="(max-width: 768px) 90vw, 44vw"
        className="object-cover"
        priority={false}
      />
      {/* Subtle studio top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0.42) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-white/80 backdrop-blur-md">
          {visibilityLabel}
        </span>
        {badgeText ? (
          <span className="rounded-full border border-white/25 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-md">
            {badgeText}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectPreviewLayer({ project }: ProjectPreviewLayerProps) {
  const { locale, t } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;

  const getVisibilityLabel = (visibility: ProjectCaseStudy['visibility']) => {
    if (visibility === 'public') {
      return locale === 'es' ? 'Código Público' : 'Public Repo';
    }
    if (visibility === 'hybrid') {
      return locale === 'es' ? 'Híbrido · Releases' : 'Hybrid · Releases';
    }
    return locale === 'es' ? 'Privado · Arquitectura' : 'Private · Case Study';
  };

  return (
    <AnimatePresence mode="sync">
      {project ? (
        <motion.div
          key={project.slug}
          aria-live="polite"
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: 'translateY(8px)' }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 1, transform: 'translateY(0px)' }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: 'translateY(-4px)' }
          }
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {/* Obsidian atmosphere + subtle project accent radial wash */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/84"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                project.layoutVariant === 1
                  ? `radial-gradient(ellipse 62% 54% at 72% 62%, ${project.accentColor}36 0%, rgba(0, 0, 0, 0) 74%)`
                  : project.layoutVariant === 2
                    ? `radial-gradient(ellipse 60% 56% at 40% 42%, ${project.accentColor}38 0%, rgba(0, 0, 0, 0) 74%)`
                    : `radial-gradient(ellipse 62% 54% at 34% 58%, ${project.accentColor}36 0%, rgba(0, 0, 0, 0) 74%)`,
            }}
          />

          {/* Mobile responsive preview layout (< md) */}
          <div className="relative flex h-full w-full flex-col justify-center px-5 pt-20 pb-36 md:hidden">
            <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-white/60 uppercase">
              <span>{t(CATEGORY_LABELS[project.category])}</span>
              <span>{project.year}</span>
            </div>

            <StudioCard
              project={project}
              title={t(project.title)}
              badgeText={project.badge ? t(project.badge) : undefined}
              visibilityLabel={getVisibilityLabel(project.visibility)}
              className="mb-4"
            />

            <h2 className="editorial-display text-[clamp(2.4rem,10vw,3.4rem)] text-white">
              {t(project.title)}
            </h2>
            <p className="mt-2 line-clamp-2 max-w-[38ch] text-[13.5px] leading-relaxed text-white/75">
              {t(project.summary)}
            </p>
          </div>

          {/* Desktop 3 alternating Metalab editorial compositions (>= md) */}
          <div className="relative hidden h-full w-full pr-7 pl-[220px] pt-[74px] pb-16 md:block lg:pr-12 lg:pl-[250px]">
            {/* LAYOUT VARIANT 1: Eyebrow top-center, massive serif bottom-left, 16:10 studio card + summary bottom-right */}
            {project.layoutVariant === 1 ? (
              <div className="relative grid h-full w-full grid-cols-12 grid-rows-[auto_1fr_auto] gap-6">
                <div className="col-span-8 col-start-3 flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-[13px] text-white/75">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-white/50 uppercase">
                    {t(CATEGORY_LABELS[project.category])} · {project.year}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    /
                  </span>
                  <span>
                    {project.deliverables
                      .slice(0, 3)
                      .map((item) => t(item))
                      .join(', ')}
                  </span>
                </div>

                {/* Middle breathing room + bottom editorial split */}
                <div className="col-span-6 row-start-3 flex flex-col justify-end pb-4">
                  {project.metrics.length > 0 ? (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.metrics.slice(0, 2).map((metric, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-baseline gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 backdrop-blur-md"
                        >
                          <span className="font-mono text-[12px] font-medium text-white">
                            {metric.value}
                          </span>
                          <span className="text-[11px] text-white/60">
                            {t(metric.label)}
                          </span>
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <h2 className="editorial-display text-[clamp(3rem,6.2vw,5.4rem)] text-white">
                    {t(project.title)}
                  </h2>
                  <p className="mt-3 line-clamp-3 max-w-[34ch] text-[14.5px] leading-relaxed text-white/78">
                    {t(project.summary)}
                  </p>
                </div>

                <div className="col-span-6 col-start-7 row-span-2 row-start-2 flex flex-col justify-end pb-4">
                  <StudioCard
                    project={project}
                    title={t(project.title)}
                    badgeText={project.badge ? t(project.badge) : undefined}
                    visibilityLabel={getVisibilityLabel(project.visibility)}
                  />
                  <div className="mt-3 flex flex-wrap justify-end gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-white/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* LAYOUT VARIANT 2 (Midjourney archetype): Deliverables top-center, studio card top-right, massive serif bottom-center, 3-line summary bottom-right */}
            {project.layoutVariant === 2 ? (
              <div className="relative grid h-full w-full grid-cols-12 grid-rows-[1fr_auto] gap-6">
                {/* Upper half: deliverables center-left, studio card top-right */}
                <div className="col-span-5 flex flex-col justify-start pt-8 pl-4">
                  <p className="text-[13.5px] leading-relaxed text-white/80">
                    {project.deliverables
                      .slice(0, 3)
                      .map((item) => t(item))
                      .join(', ')}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10.5px] text-white/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="col-span-7 col-start-6 flex items-start justify-end pt-3">
                  <StudioCard
                    project={project}
                    title={t(project.title)}
                    badgeText={project.badge ? t(project.badge) : undefined}
                    visibilityLabel={getVisibilityLabel(project.visibility)}
                    className="max-w-[540px]"
                  />
                </div>

                {/* Lower half: massive serif bottom-center + narrow 3-line summary bottom-right */}
                <div className="col-span-8 flex flex-col justify-end pb-4 pl-6">
                  <h2 className="editorial-display text-[clamp(3.2rem,6.8vw,6rem)] text-white">
                    {t(project.title)}
                  </h2>
                </div>

                <div className="col-span-4 flex flex-col justify-end pb-5">
                  <p className="line-clamp-3 max-w-[28ch] text-[14px] leading-[1.45] text-white/82">
                    {t(project.summary)}
                  </p>
                  {project.metrics[0] ? (
                    <p className="mt-2.5 font-mono text-[11px] text-white/55">
                      {project.metrics[0].value} · {t(project.metrics[0].label)}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* LAYOUT VARIANT 3: Studio card offset left-center, massive serif title right/upper-right, top metric badges + 3-line summary */}
            {project.layoutVariant === 3 ? (
              <div className="relative grid h-full w-full grid-cols-12 items-center gap-8">
                <div className="col-span-6 flex flex-col justify-center">
                  <StudioCard
                    project={project}
                    title={t(project.title)}
                    badgeText={project.badge ? t(project.badge) : undefined}
                    visibilityLabel={getVisibilityLabel(project.visibility)}
                    className="max-w-[520px]"
                  />
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-white/55">
                    <span>{t(CATEGORY_LABELS[project.category])}</span>
                    <span>{project.year}</span>
                  </div>
                </div>

                <div className="col-span-6 flex flex-col justify-center pl-2">
                  <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
                    {project.deliverables
                      .slice(0, 2)
                      .map((item) => t(item))
                      .join(' · ')}
                  </p>

                  <h2 className="editorial-display text-[clamp(3rem,6vw,5.4rem)] text-white">
                    {t(project.title)}
                  </h2>

                  {project.metrics.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.metrics.slice(0, 3).map((metric, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-white/14 bg-white/[0.06] px-3 py-1.5 backdrop-blur-md"
                        >
                          <div className="font-mono text-[13px] font-medium text-white">
                            {metric.value}
                          </div>
                          <div className="text-[10.5px] text-white/58">
                            {t(metric.label)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <p className="mt-5 line-clamp-3 max-w-[36ch] text-[14.5px] leading-relaxed text-white/80">
                    {t(project.summary)}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
