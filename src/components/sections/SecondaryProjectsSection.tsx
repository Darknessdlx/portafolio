'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  FolderCode,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/context/LocaleContext';
import { secondaryProjects } from '@/data/projects';
import { cn } from '@/lib/utils';
import type {
  LocalizedText,
  SecondaryProjectCategory,
} from '@/types/portfolio';

type SecondaryFilter = 'all' | SecondaryProjectCategory;

const FILTERS: { id: SecondaryFilter; label: LocalizedText }[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'fullstack', label: { es: 'Full-Stack', en: 'Full-Stack' } },
  { id: 'ai-ml', label: { es: 'IA & ML', en: 'AI & ML' } },
  { id: 'backend', label: { es: 'Backend', en: 'Backend' } },
];

const CATEGORY_LABELS: Record<SecondaryProjectCategory, LocalizedText> = {
  fullstack: { es: 'Full-Stack', en: 'Full-Stack' },
  'ai-ml': { es: 'IA & ML', en: 'AI & ML' },
  backend: { es: 'Backend', en: 'Backend' },
};

interface SecondaryProjectsSectionProps {
  defaultOpen?: boolean;
}

export function SecondaryProjectsSection({
  defaultOpen = false,
}: SecondaryProjectsSectionProps) {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeCategory, setActiveCategory] = useState<SecondaryFilter>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return secondaryProjects;
    return secondaryProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section
      aria-label={t({
        es: 'Proyectos de Formación y Fundamentos',
        en: 'Foundations and Training Projects',
      })}
      className="bg-background py-10 text-foreground md:py-14"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="rounded-3xl border border-border bg-surface/40">
          {/* Collapsible Trigger */}
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="secondary-projects-panel"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex w-full cursor-pointer flex-col gap-4 px-6 py-6 text-left transition-[background-color] duration-200 ease-[var(--ease-out)] hover:bg-surface/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-7"
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground-secondary">
                <FolderCode className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="editorial-display text-2xl text-foreground sm:text-3xl">
                    {t({
                      es: 'Proyectos de Formación & Fundamentos',
                      en: 'Foundations & Training Projects',
                    })}
                  </h2>
                  <Badge
                    variant="secondary"
                    className="font-mono text-[11px] tabular-nums"
                  >
                    {secondaryProjects.length}
                  </Badge>
                </div>
                <p className="mt-1.5 max-w-[58ch] text-sm text-foreground-secondary">
                  {t({
                    es: 'Builds full-stack, laboratorios de IA/Deep Learning en Hybridge y APIs Java/Spring Boot que consolidan las bases técnicas.',
                    en: 'Full-stack builds, Hybridge AI/Deep Learning labs, and Java/Spring Boot APIs underpinning core engineering fundamentals.',
                  })}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 self-end sm:self-center">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {isOpen
                  ? t({ es: 'Ocultar', en: 'Hide' })
                  : t({ es: 'Explorar', en: 'Explore' })}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground">
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)]',
                    isOpen && 'rotate-180'
                  )}
                />
              </span>
            </div>
          </button>

          {/* Smooth CSS Grid Expandable Content */}
          <div
            id="secondary-projects-panel"
            className={cn(
              'grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)]',
              isOpen
                ? 'grid-rows-[1fr] opacity-100'
                : 'grid-rows-[0fr] opacity-0'
            )}
          >
            <div className="overflow-hidden">
              <div className="border-t border-border px-6 pt-6 pb-7 md:px-8 md:pb-8">
                {/* Filter Pills */}
                <div
                  role="group"
                  aria-label={t({
                    es: 'Filtrar proyectos de formación',
                    en: 'Filter foundation projects',
                  })}
                  className="mb-6 flex flex-wrap items-center gap-2"
                >
                  {FILTERS.map((filter) => {
                    const isActive = activeCategory === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveCategory(filter.id)}
                        className={cn(
                          'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97]',
                          isActive
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground-secondary hover:border-border-strong hover:text-foreground'
                        )}
                      >
                        {t(filter.label)}
                      </button>
                    );
                  })}
                </div>

                {/* Compact Project Cards Grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 transition-[border-color] duration-200 ease-[var(--ease-out)] hover:border-border-strong"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                            {t(CATEGORY_LABELS[project.category])}
                          </span>
                          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-3.5 text-base font-medium tracking-tight text-foreground">
                          {t(project.title)}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                          {t(project.summary)}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-4 border-t border-border/70 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-border bg-surface/80 px-2 py-0.5 font-mono text-[11px] text-foreground-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {(project.liveUrl || project.repoUrl) && (
                          <div className="flex flex-wrap items-center gap-4">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors duration-200 hover:text-accent-bright"
                              >
                                <span>
                                  {t({ es: 'Demo en vivo', en: 'Live demo' })}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-secondary transition-colors duration-200 hover:text-foreground"
                              >
                                <Code2 className="h-3.5 w-3.5" />
                                <span>GitHub</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
