'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Globe,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/context/LocaleContext';
import { flagshipProjects } from '@/data/projects';
import { cn } from '@/lib/utils';
import type {
  LocalizedText,
  ProjectCaseStudy,
  ProjectCategory,
  ProjectVisibility,
} from '@/types/portfolio';

type FilterValue = 'all' | ProjectCategory;

interface FilterOption {
  id: FilterValue;
  label: LocalizedText;
}

const CATEGORY_FILTERS: FilterOption[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'ai-cloud', label: { es: 'AI & Cloud', en: 'AI & Cloud' } },
  { id: 'saas', label: { es: 'SaaS', en: 'SaaS' } },
  {
    id: 'desktop-mobile',
    label: { es: 'Desktop & Mobile', en: 'Desktop & Mobile' },
  },
  { id: 'enterprise', label: { es: 'Enterprise', en: 'Enterprise' } },
];

const CATEGORY_LABELS: Record<ProjectCategory, LocalizedText> = {
  'ai-cloud': { es: 'AI & Cloud', en: 'AI & Cloud' },
  saas: { es: 'SaaS', en: 'SaaS' },
  'desktop-mobile': { es: 'Desktop & Mobile', en: 'Desktop & Mobile' },
  enterprise: { es: 'Enterprise', en: 'Enterprise' },
};

function getVisibilityMeta(visibility: ProjectVisibility): {
  label: LocalizedText;
  icon: 'public' | 'private' | 'hybrid';
} {
  switch (visibility) {
    case 'public':
      return {
        label: { es: 'Repo Público', en: 'Public Repo' },
        icon: 'public',
      };
    case 'hybrid':
      return {
        label: { es: 'Releases Públicos', en: 'Public Releases' },
        icon: 'hybrid',
      };
    case 'private':
    default:
      return {
        label: { es: 'Privado · Caso de Estudio', en: 'Private · Case Study' },
        icon: 'private',
      };
  }
}

export function WorkPageHeader() {
  const { t } = useLocale();

  return (
    <section className="bg-background pt-28 pb-12 text-foreground md:pt-36 md:pb-16">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({
                es: `Índice de Ingeniería · ${String(flagshipProjects.length).padStart(2, '0')} Casos de Estudio`,
                en: `Engineering Index · ${String(flagshipProjects.length).padStart(2, '0')} Case Studies`,
              })}
            </p>
            <h1 className="editorial-display mt-4 text-[clamp(3rem,7.2vw,6rem)] text-foreground">
              {t({
                es: 'Sistemas construidos para producción.',
                en: 'Systems engineered for production.',
              })}
            </h1>
          </div>
          <p className="max-w-[40ch] text-[15px] leading-relaxed text-foreground-secondary md:pb-2">
            {t({
              es: 'Arquitecturas Full-Stack, IA aplicada en AWS, aplicaciones desktop en Rust/Tauri y plataformas SaaS con métricas verificables.',
              en: 'Full-Stack architectures, applied AI on AWS, Rust/Tauri desktop applications, and SaaS platforms backed by verifiable metrics.',
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

interface SelectedWorkSectionProps {
  showHeader?: boolean;
  showAllLink?: boolean;
}

export function SelectedWorkSection({
  showHeader = true,
  showAllLink = false,
}: SelectedWorkSectionProps) {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      all: flagshipProjects.length,
      'ai-cloud': 0,
      saas: 0,
      'desktop-mobile': 0,
      enterprise: 0,
    };
    for (const project of flagshipProjects) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return flagshipProjects;
    return flagshipProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section
      id="work"
      className={cn(
        'bg-background text-foreground',
        showHeader ? 'py-24 md:py-32' : 'pb-20 pt-2 md:pb-28'
      )}
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        {showHeader && (
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {t({
                  es: '01 / Proyectos Destacados',
                  en: '01 / Selected Work',
                })}
              </p>
              <h2 className="editorial-display mt-3.5 text-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground">
                {t({
                  es: 'Casos de estudio seleccionados',
                  en: 'Selected engineering case studies',
                })}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-[38ch] text-sm leading-relaxed text-foreground-secondary md:text-right sm:text-[15px]">
                {t({
                  es: 'Del diseño de arquitectura al despliegue: sistemas cloud, desktop y SaaS evaluados por su impacto técnico.',
                  en: 'From system architecture to deployment: cloud, desktop, and SaaS platforms measured by real technical impact.',
                })}
              </p>
              {showAllLink && (
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-accent-bright"
                >
                  <span>
                    {t({
                      es: 'Ver índice completo y archivo',
                      en: 'View full index & archive',
                    })}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label={t({
            es: 'Filtrar proyectos por categoría',
            en: 'Filter projects by category',
          })}
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            const count = categoryCounts[filter.id];
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97]',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface/60 text-foreground-secondary hover:border-border-strong hover:text-foreground'
                )}
              >
                <span>{t(filter.label)}</span>
                <span
                  className={cn(
                    'font-mono text-[11px] tabular-nums',
                    isActive
                      ? 'text-primary-foreground/75'
                      : 'text-muted-foreground'
                  )}
                >
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hairline Editorial Rows */}
        <div className="border-t border-border">
          {filteredProjects.map((project, index) => (
            <ProjectIndexRow
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectIndexRow({
  project,
  index,
}: {
  project: ProjectCaseStudy;
  index: number;
}) {
  const { t } = useLocale();
  const visibilityMeta = getVisibilityMeta(project.visibility);
  const topMetrics = project.metrics.slice(0, 2);
  const visibleStack = project.stack.slice(0, 5);
  const remainingStackCount = Math.max(0, project.stack.length - 5);

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block border-b border-border py-8 transition-[background-color] duration-200 ease-[var(--ease-out)] hover:bg-surface/45 focus-visible:bg-surface/55 focus-visible:outline-none md:py-10"
    >
      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
        {/* Col 1-5: Index + Serif Title + Badges */}
        <div className="flex flex-col gap-3.5 lg:col-span-5 lg:pr-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {t(CATEGORY_LABELS[project.category])}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
              · {project.year}
            </span>
          </div>

          <h3 className="editorial-display text-3xl text-foreground transition-colors duration-200 group-hover:text-foreground sm:text-4xl lg:text-[2.6rem]">
            {t(project.title)}
          </h3>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {project.badge && (
              <Badge
                variant="accent"
                className="border-accent/40 bg-accent/15 text-[11px] font-medium text-foreground"
              >
                <Sparkles className="h-3 w-3 text-accent-bright" />
                {t(project.badge)}
              </Badge>
            )}

            <Badge
              variant="secondary"
              className="text-[11px] font-normal text-foreground-secondary"
            >
              {visibilityMeta.icon === 'public' && (
                <Globe className="h-3 w-3 text-muted-foreground" />
              )}
              {visibilityMeta.icon === 'hybrid' && (
                <Layers className="h-3 w-3 text-muted-foreground" />
              )}
              {visibilityMeta.icon === 'private' && (
                <Lock className="h-3 w-3 text-muted-foreground" />
              )}
              {t(visibilityMeta.label)}
            </Badge>
          </div>
        </div>

        {/* Col 6-9: Summary + Top 2 Metrics + Stack + CTA */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <p className="line-clamp-2 max-w-[46ch] text-sm leading-relaxed text-foreground-secondary sm:text-[15px]">
            {t(project.summary)}
          </p>

          {topMetrics.length > 0 && (
            <div className="grid grid-cols-2 gap-4 border-t border-border/70 pt-3.5">
              {topMetrics.map((metric) => (
                <div key={metric.value + metric.label.es} className="min-w-0">
                  <p className="truncate font-mono text-base font-medium tabular-nums text-foreground sm:text-lg">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                    {t(metric.label)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-foreground-secondary"
                >
                  {tech}
                </span>
              ))}
              {remainingStackCount > 0 && (
                <span className="font-mono text-[11px] text-muted-foreground">
                  +{remainingStackCount}
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors duration-200 group-hover:text-accent-bright">
              <span>{t({ es: 'Ver caso', en: 'View case' })}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>

        {/* Col 10-12: Crisp 16:10 Studio Thumbnail */}
        <div className="lg:col-span-3">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-[#07070b] transition-[border-color,transform] duration-300 ease-[var(--ease-out)] group-hover:border-border-strong">
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-[var(--ease-out)] group-hover:opacity-100"
              style={{
                background: `radial-gradient(circle at 50% 0%, ${project.accentColor}26, transparent 70%)`,
              }}
              aria-hidden="true"
            />
            <Image
              src={project.image}
              alt={t(project.title)}
              width={640}
              height={400}
              unoptimized
              className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.04]"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
