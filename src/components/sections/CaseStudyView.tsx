'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/context/LocaleContext';
import {
  flagshipProjects,
  getNextProject,
  getProjectBySlug,
} from '@/data/projects';
import type {
  LocalizedText,
  ProjectCategory,
  ProjectVisibility,
} from '@/types/portfolio';

const CATEGORY_LABELS: Record<ProjectCategory, LocalizedText> = {
  'ai-cloud': { es: 'AI & Cloud', en: 'AI & Cloud' },
  saas: { es: 'SaaS', en: 'SaaS' },
  'desktop-mobile': { es: 'Desktop & Mobile', en: 'Desktop & Mobile' },
  enterprise: { es: 'Enterprise', en: 'Enterprise' },
};

const VISIBILITY_LABELS: Record<ProjectVisibility, LocalizedText> = {
  public: { es: 'Repo Público', en: 'Public Repo' },
  hybrid: { es: 'Híbrido · Releases Públicos', en: 'Hybrid · Public Releases' },
  private: { es: 'Privado · Caso de Estudio', en: 'Private · Case Study' },
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

interface CaseStudyViewProps {
  slug: string;
}

export function CaseStudyView({ slug }: CaseStudyViewProps) {
  const { t } = useLocale();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="bg-background pt-32 pb-24 text-foreground">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            404
          </p>
          <h1 className="editorial-display mt-3 text-4xl sm:text-5xl">
            {t({ es: 'Caso de estudio no encontrado', en: 'Case study not found' })}
          </h1>
          <div className="mt-6">
            <Button asChild variant="outline">
              <Link href="/work">
                <ArrowLeft className="h-4 w-4" />
                <span>{t({ es: 'Volver a proyectos', en: 'Back to projects' })}</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const projectIndex = flagshipProjects.findIndex((p) => p.slug === slug);
  const nextProject = getNextProject(slug) ?? flagshipProjects[0];
  const hasActions = Boolean(
    project.liveUrl || project.repoUrl || project.releasesUrl
  );

  return (
    <article className="bg-background text-foreground">
      {/* Top Breadcrumb + Hero Header */}
      <header className="pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          {/* Top Navigation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-xs font-medium text-foreground-secondary transition-colors duration-200 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-x-0.5" />
              <span>
                {t({ es: 'Todos los proyectos', en: 'All projects' })}
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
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
                {project.visibility === 'public' && (
                  <Globe className="h-3 w-3 text-muted-foreground" />
                )}
                {project.visibility === 'hybrid' && (
                  <Layers className="h-3 w-3 text-muted-foreground" />
                )}
                {project.visibility === 'private' && (
                  <Lock className="h-3 w-3 text-muted-foreground" />
                )}
                {t(VISIBILITY_LABELS[project.visibility])}
              </Badge>

              {projectIndex >= 0 && (
                <span className="ml-1 font-mono text-[11px] tabular-nums text-muted-foreground">
                  {String(projectIndex + 1).padStart(2, '0')} /{' '}
                  {String(flagshipProjects.length).padStart(2, '0')}
                </span>
              )}
            </div>
          </div>

          {/* Monumental Title + Tagline */}
          <div className="mt-10 max-w-5xl md:mt-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t(CATEGORY_LABELS[project.category])}
              {project.client ? ` · ${t(project.client)}` : ''}
            </p>

            <h1 className="editorial-display mt-4 text-[clamp(2.85rem,7.2vw,6.25rem)] text-foreground">
              {t(project.title)}
            </h1>

            <p className="mt-6 max-w-[46ch] text-lg leading-snug text-foreground-secondary sm:text-xl md:text-2xl">
              {t(project.tagline)}
            </p>
          </div>

          {/* Primary Action Buttons */}
          {hasActions && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Button asChild size="default">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>
                      {t({ es: 'Demo en vivo', en: 'Live demo' })}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}

              {project.repoUrl && (
                <Button asChild variant="outline" size="default">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>
                      {t({ es: 'Código en GitHub', en: 'GitHub Repository' })}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}

              {project.releasesUrl && (
                <Button asChild variant="secondary" size="default">
                  <a
                    href={project.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="h-4 w-4" />
                    <span>Releases</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          )}

          {/* 3-Column Metadata Strip */}
          <div className="mt-12 grid grid-cols-1 gap-8 border-y border-border py-7 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {t({ es: 'Rol', en: 'Role' })}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground sm:text-[15px]">
                {t(project.role)}
              </p>
              {project.client && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {t(project.client)}
                </p>
              )}
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {t({ es: 'Año & Acceso', en: 'Year & Access' })}
              </p>
              <p className="mt-2 font-mono text-sm tabular-nums text-foreground sm:text-[15px]">
                {project.year}
              </p>
              <p className="mt-1 text-xs text-foreground-secondary">
                {t(VISIBILITY_LABELS[project.visibility])}
              </p>
            </div>

            <div className="md:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {t({ es: 'Entregables & Stack', en: 'Deliverables & Stack' })}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-foreground">
                {project.deliverables.map((item, idx) => (
                  <span key={item.es} className="inline-flex items-center gap-2">
                    <span>{t(item)}</span>
                    {idx < project.deliverables.length - 1 && (
                      <span className="text-muted-foreground">·</span>
                    )}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Bleed Dark-Studio Primary Showcase Frame */}
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-[#06060a] sm:rounded-3xl">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 65% 50% at 50% 0%, ${project.accentColor}26, transparent 70%)`,
              }}
              aria-hidden="true"
            />
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.image}
                alt={t(project.title)}
                width={1600}
                height={1000}
                unoptimized
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body */}
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        {/* 01 / El Problema */}
        <section className="grid grid-cols-1 gap-6 border-t border-border py-14 md:grid-cols-12 md:gap-12 md:py-20">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({ es: '01 / El Problema', en: '01 / The Problem' })}
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              {t({
                es: 'Contexto operativo y restricciones reales',
                en: 'Operational context & real-world constraints',
              })}
            </h2>
          </div>

          <div className="md:col-span-7">
            <p className="max-w-[48ch] text-base leading-[1.75] text-foreground-secondary sm:text-[17px]">
              {t(project.problem)}
            </p>
          </div>
        </section>

        {/* 02 / La Solución */}
        <section className="border-t border-border py-14 md:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {t({ es: '02 / La Solución', en: '02 / The Solution' })}
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {t({
                  es: 'Diseño de producto y ejecución técnica',
                  en: 'Product design & technical execution',
                })}
              </h2>
            </div>

            <div className="md:col-span-7">
              <p className="max-w-[48ch] text-base leading-[1.75] text-foreground-secondary sm:text-[17px]">
                {t(project.solution)}
              </p>
            </div>
          </div>

          {/* Optional Secondary Visual Spread (e.g. Kick System Web alongside Desktop) */}
          {project.secondaryImage && (
            <figure className="mt-12 md:mt-16">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-[#06060a] sm:rounded-3xl">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse 60% 45% at 50% 100%, ${project.accentColor}22, transparent 70%)`,
                  }}
                  aria-hidden="true"
                />
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.secondaryImage}
                    alt={`${t(project.title)} — ${t({
                      es: 'Plataforma complementaria',
                      en: 'Companion platform',
                    })}`}
                    width={1600}
                    height={1000}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>
                  {t({
                    es: 'Vista del ecosistema web y plataforma complementaria',
                    en: 'Companion web platform & ecosystem view',
                  })}
                </span>
                <span>{project.year}</span>
              </figcaption>
            </figure>
          )}
        </section>

        {/* 03 / Arquitectura del Sistema */}
        <section className="border-t border-border py-14 md:py-20">
          <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {t({
                  es: '03 / Arquitectura del Sistema',
                  en: '03 / System Architecture',
                })}
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {t({
                  es: 'Flujo de datos y capas principales',
                  en: 'Data pipeline & core architectural layers',
                })}
              </h2>
            </div>
            <div className="md:col-span-7 md:self-end">
              <p className="max-w-[48ch] text-sm leading-relaxed text-foreground-secondary sm:text-[15px]">
                {t({
                  es: 'Desglose paso a paso de cómo fluye una solicitud desde la interfaz hasta la persistencia, cómputo y entrega.',
                  en: 'Step-by-step flow tracing how requests move from client interfaces through compute, storage, and delivery.',
                })}
              </p>
            </div>
          </div>

          <ol className="relative space-y-4">
            {project.architectureSteps.map((step, index) => {
              const isLast = index === project.architectureSteps.length - 1;
              return (
                <li
                  key={step.id}
                  className="relative grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface/45 p-6 transition-[border-color] duration-200 hover:border-border-strong md:grid-cols-12 md:items-start md:gap-8 md:p-7"
                >
                  {/* Connector line between steps on desktop */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-4 left-9 hidden h-4 w-px bg-border-strong md:block"
                    />
                  )}

                  <div className="flex items-center gap-3.5 md:col-span-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background font-mono text-xs tabular-nums text-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-medium tracking-tight text-foreground sm:text-lg">
                      {t(step.label)}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-3.5 md:col-span-8">
                    <p className="max-w-[56ch] text-sm leading-relaxed text-foreground-secondary sm:text-[15px]">
                      {t(step.description)}
                    </p>
                    {step.tech && step.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {step.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 04 / Decisiones Técnicas Clave */}
        <section className="grid grid-cols-1 gap-8 border-t border-border py-14 md:grid-cols-12 md:gap-12 md:py-20">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({
                es: '04 / Decisiones Técnicas Clave',
                en: '04 / Key Engineering Decisions',
              })}
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              {t({
                es: 'Trade-offs, patrones y resiliencia',
                en: 'Trade-offs, patterns & resilience',
              })}
            </h2>
          </div>

          <div className="md:col-span-7">
            <ol className="border-t border-border">
              {project.technicalDecisions.map((decision, index) => (
                <li
                  key={decision.es}
                  className="flex items-start gap-5 border-b border-border py-5"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="max-w-[54ch] text-sm leading-[1.7] text-foreground-secondary sm:text-[15px]">
                    {t(decision)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 / Resultados y Métricas */}
        <section className="border-t border-border py-14 md:py-20">
          <div className="mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({
                es: '05 / Resultados y Métricas',
                en: '05 / Outcomes & Metrics',
              })}
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              {t({
                es: 'Impacto medible en rendimiento y operación',
                en: 'Measurable performance & operational impact',
              })}
            </h2>
          </div>

          {/* Bold JetBrains Mono Metric Grid */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.value + metric.label.es}
                className="flex flex-col justify-between bg-surface/70 p-6 sm:p-7"
              >
                <p className="font-mono text-3xl font-medium tracking-tight tabular-nums text-foreground sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                  {t(metric.label)}
                </p>
              </div>
            ))}
          </div>

          {/* Outcomes List */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.outcomes.map((outcome) => (
              <div
                key={outcome.es}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface/35 p-5"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-[15px]">
                  {t(outcome)}
                </p>
              </div>
            ))}
          </div>

          {/* Tasteful Confidentiality / Private Source Note */}
          {project.confidentialityNote && (
            <aside className="mt-10 flex items-start gap-4 rounded-2xl border border-border bg-surface/60 p-5 sm:p-6">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t({
                    es: 'Nota de Confidencialidad',
                    en: 'Confidentiality Note',
                  })}
                </p>
                <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-foreground-secondary">
                  {t(project.confidentialityNote)}
                </p>
              </div>
            </aside>
          )}
        </section>
      </div>

      {/* Next Case Study Teaser */}
      {nextProject && (
        <section className="mt-8 border-t border-border bg-surface/35 py-16 md:py-24">
          <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
            >
              <div className="md:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t({
                    es: 'Siguiente caso de estudio',
                    en: 'Next case study',
                  })}
                </p>
                <h2 className="editorial-display mt-3.5 text-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground transition-colors duration-200 group-hover:text-accent-bright">
                  {t(nextProject.title)}
                </h2>
                <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  {t(nextProject.tagline)}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <span>
                    {t({ es: 'Explorar caso', en: 'Explore case study' })}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-[#07070b] transition-[border-color] duration-300 group-hover:border-border-strong">
                  <Image
                    src={nextProject.image}
                    alt={t(nextProject.title)}
                    width={800}
                    height={500}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}
