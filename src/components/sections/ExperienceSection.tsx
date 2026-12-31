'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Building2,
  FileText,
  GraduationCap,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/context/LocaleContext';
import {
  certifications,
  education,
  experiences,
} from '@/data/experience';
import { getProjectBySlug } from '@/data/projects';
import { cn } from '@/lib/utils';
import type { ExperienceItem, LocalizedText } from '@/types/portfolio';

const EXPERIENCE_TYPE_LABELS: Record<ExperienceItem['type'], LocalizedText> = {
  internship: { es: 'Prácticas Profesionales', en: 'Internship' },
  independent: { es: 'Independiente', en: 'Independent' },
  'full-time': { es: 'Tiempo Completo', en: 'Full-Time' },
};

export function ExperiencePageHeader() {
  const { t } = useLocale();

  return (
    <section className="bg-background pt-28 pb-10 text-foreground md:pt-36 md:pb-14">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({
                es: 'Trayectoria Profesional · Educación · Certificaciones',
                en: 'Professional Experience · Education · Certifications',
              })}
            </p>
            <h1 className="editorial-display mt-4 text-[clamp(3rem,7.2vw,6rem)] text-foreground">
              {t({
                es: 'Experiencia y credenciales verificables.',
                en: 'Experience & verifiable credentials.',
              })}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:pb-2">
            <Link
              href="/cv"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-out)] hover:border-border-strong active:scale-[0.97]"
            >
              <FileText className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{t({ es: 'Ver CV ATS / PDF', en: 'View ATS CV / PDF' })}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExperienceSectionProps {
  compact?: boolean;
}

export function ExperienceSection({ compact = false }: ExperienceSectionProps) {
  const { t } = useLocale();

  return (
    <section
      id="experience"
      className={cn(
        'bg-background text-foreground',
        compact ? 'py-24 md:py-32' : 'pt-4 pb-24 md:pb-32'
      )}
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        {compact && (
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {t({
                  es: '02 / Trayectoria & Credenciales',
                  en: '02 / Experience & Credentials',
                })}
              </p>
              <h2 className="editorial-display mt-3.5 text-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground">
                {t({
                  es: 'Experiencia, formación y certificaciones',
                  en: 'Experience, education & certifications',
                })}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-accent-bright"
              >
                <span>
                  {t({ es: 'Ver trayectoria completa', en: 'Full background' })}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/cv"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground-secondary transition-colors duration-200 hover:text-foreground"
              >
                <span>{t({ es: 'CV ATS (PDF)', en: 'ATS Resume (PDF)' })}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Band A: Professional Experience */}
        <div>
          <div className="mb-6 flex items-center gap-2.5">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {t({ es: 'Experiencia Profesional', en: 'Work Experience' })}
            </h3>
          </div>

          <div className="border-t border-border">
            {experiences.map((exp) => {
              const visibleHighlights = compact
                ? exp.highlights.slice(0, 3)
                : exp.highlights;

              return (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 gap-6 border-b border-border py-8 md:grid-cols-12 md:gap-10 md:py-10"
                >
                  {/* Left metadata column */}
                  <div className="flex flex-col gap-2 md:col-span-4">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {t(exp.period)}
                    </span>
                    <h4 className="editorial-display text-2xl text-foreground sm:text-3xl">
                      {exp.organization}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {t(exp.location)}
                    </p>
                    <div className="pt-1">
                      <Badge
                        variant="secondary"
                        className="text-[11px] font-normal text-foreground-secondary"
                      >
                        {t(EXPERIENCE_TYPE_LABELS[exp.type])}
                      </Badge>
                    </div>
                  </div>

                  {/* Right architectural highlights column */}
                  <div className="flex flex-col gap-5 md:col-span-8">
                    <div>
                      <p className="text-lg font-medium tracking-tight text-foreground sm:text-xl">
                        {t(exp.role)}
                      </p>
                      <p className="mt-2.5 max-w-[60ch] text-[15px] leading-relaxed text-foreground-secondary">
                        {t(exp.summary)}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-sm leading-relaxed text-foreground-secondary">
                      {visibleHighlights.map((highlight) => (
                        <li
                          key={highlight.es}
                          className="flex items-start gap-3"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright"
                            aria-hidden="true"
                          />
                          <span>{t(highlight)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {exp.relatedProjectSlugs &&
                        exp.relatedProjectSlugs.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            {exp.relatedProjectSlugs.map((slug) => {
                              const related = getProjectBySlug(slug);
                              return (
                                <Link
                                  key={slug}
                                  href={`/work/${slug}`}
                                  className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-[border-color,color] duration-200 hover:border-border-strong hover:text-accent-bright"
                                >
                                  <Terminal className="h-3 w-3 text-muted-foreground" />
                                  <span>
                                    {t({ es: 'Caso:', en: 'Case:' })}{' '}
                                    {related
                                      ? t(related.shortTitle)
                                      : slug}
                                  </span>
                                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </Link>
                              );
                            })}
                          </div>
                        )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Band B: Education */}
        <div className="mt-16 md:mt-20">
          <div className="mb-6 flex items-center gap-2.5">
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {t({ es: 'Educación', en: 'Education' })}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {education.map((edu) => (
              <article
                key={edu.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-6 transition-[border-color] duration-200 hover:border-border-strong md:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {t(edu.period)}
                    </span>
                    <Badge
                      variant="secondary"
                      className="text-[11px] font-normal"
                    >
                      {t(edu.status)}
                    </Badge>
                  </div>

                  <h4 className="editorial-display mt-3.5 text-2xl text-foreground sm:text-3xl">
                    {edu.institution}
                  </h4>
                  <p className="mt-1.5 text-[15px] font-medium text-foreground-secondary">
                    {t(edu.degree)}
                  </p>
                  {edu.location && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {t(edu.location)}
                    </p>
                  )}
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-sm text-foreground-secondary">
                    {(compact ? edu.highlights.slice(0, 2) : edu.highlights).map(
                      (item) => (
                        <li key={item.es} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                            aria-hidden="true"
                          />
                          <span>{t(item)}</span>
                        </li>
                      )
                    )}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Band C: 5 Verifiable Certifications */}
        <div className="mt-16 md:mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {t({
                  es: `${certifications.length} Certificaciones Verificables`,
                  en: `${certifications.length} Verifiable Certifications`,
                })}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-bright" />
              {t({
                es: 'Enlaces de validación directa',
                en: 'Direct verification links',
              })}
            </span>
          </div>

          <div className="border-t border-border">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="group grid grid-cols-1 items-center gap-4 border-b border-border py-5 transition-[background-color] duration-200 hover:bg-surface/40 md:grid-cols-12 md:gap-6 md:px-2"
              >
                <div className="flex items-baseline gap-3 md:col-span-5">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-[15px] font-medium text-foreground">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs text-foreground-secondary">
                      {cert.issuer} ·{' '}
                      <span className="font-mono tabular-nums text-muted-foreground">
                        {t(cert.date)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-4">
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    ID: {cert.credentialId}
                  </span>
                  {!compact && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-foreground-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex md:col-span-3 md:justify-end">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-[border-color,color,transform] duration-200 ease-[var(--ease-out)] hover:border-border-strong hover:text-accent-bright active:scale-[0.97]"
                  >
                    <span>
                      {t({
                        es: 'Verificar credencial',
                        en: 'Verify credential',
                      })}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
