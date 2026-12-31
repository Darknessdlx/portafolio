'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ExternalLink,
  Printer,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/context/LocaleContext';
import {
  certifications,
  education,
  experiences,
  skillGroups,
} from '@/data/experience';
import { profile } from '@/data/profile';
import { flagshipProjects } from '@/data/projects';
import { cn } from '@/lib/utils';

function formatCleanUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export function CvSheet() {
  const { locale, setLocale, t } = useLocale();
  const topProjects = flagshipProjects.slice(0, 5);
  const githubLink = profile.socials.find((s) => s.id === 'github');
  const linkedinLink = profile.socials.find((s) => s.id === 'linkedin');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background pt-16 pb-20 text-foreground sm:pt-20 print:min-h-0 print:bg-white print:pt-0 print:pb-0">
      {/* Static No-Print Action Bar */}
      <div className="no-print border-b border-border bg-background">
        <div className="mx-auto flex max-w-[880px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-foreground-secondary transition-colors duration-200 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-x-0.5" />
            <span>
              {t({ es: 'Volver al portafolio', en: 'Back to portfolio' })}
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* ES | EN Language Toggle */}
            <div
              role="group"
              aria-label={t({
                es: 'Idioma del currículum',
                en: 'Resume language',
              })}
              className="inline-flex items-center rounded-full border border-border bg-surface p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale('es')}
                aria-pressed={locale === 'es'}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-[background-color,color] duration-150',
                  locale === 'es'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground-secondary hover:text-foreground'
                )}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-[background-color,color] duration-150',
                  locale === 'en'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground-secondary hover:text-foreground'
                )}
              >
                EN
              </button>
            </div>

            <Button type="button" size="sm" onClick={handlePrint}>
              <Printer className="h-3.5 w-3.5" />
              <span>
                {t({
                  es: 'Descargar / Imprimir PDF',
                  en: 'Download / Print PDF',
                })}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Printable ATS Resume Sheet */}
      <div className="mx-auto max-w-[880px] px-4 pt-8 sm:px-6 sm:pt-10 print:max-w-none print:px-0 print:pt-0">
        <article className="rounded-2xl border border-border bg-white p-7 text-[#0a0a0a] shadow-2xl sm:p-11 md:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          {/* Resume Header (uses div instead of header so @media print header{display:none} preserves it) */}
          <div className="border-b border-[#d4d4d8] pb-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-sans text-2xl font-bold tracking-tight text-[#0a0a0a] sm:text-3xl print:text-[20pt]">
                  {profile.name}
                </h1>
                <p className="mt-1 text-sm font-medium text-[#3f3f46] sm:text-[15px]">
                  {t(profile.headline)}
                </p>
              </div>
              <p className="font-mono text-xs text-[#52525b]">
                {t(profile.targetLocations)}
              </p>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#3f3f46]">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono hover:underline"
              >
                {profile.email}
              </a>
              <span aria-hidden="true">·</span>
              <span>{t(profile.location)}</span>
              {githubLink && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={githubLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono hover:underline"
                  >
                    {formatCleanUrl(githubLink.href)}
                  </a>
                </>
              )}
              {linkedinLink && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={linkedinLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono hover:underline"
                  >
                    {formatCleanUrl(linkedinLink.href)}
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          <section className="print-avoid-break mt-5">
            <h2 className="border-b border-[#e4e4e7] pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#52525b]">
              {t({ es: 'Perfil Profesional', en: 'Professional Summary' })}
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.55] text-[#27272a]">
              {t(profile.shortBio)}
            </p>
          </section>

          {/* Experience */}
          <section className="mt-5">
            <h2 className="border-b border-[#e4e4e7] pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#52525b]">
              {t({ es: 'Experiencia Profesional', en: 'Experience' })}
            </h2>

            <div className="mt-3 space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="print-avoid-break">
                  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <h3 className="text-[14px] font-semibold text-[#0a0a0a]">
                      {t(exp.role)}{' '}
                      <span className="font-normal text-[#3f3f46]">
                        — {exp.organization}
                      </span>
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-[#52525b]">
                      {t(exp.period)}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#52525b]">
                    {t(exp.location)}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12.5px] leading-[1.5] text-[#27272a]">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight.es}>{t(highlight)}</li>
                    ))}
                  </ul>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[#52525b]">
                    <span className="font-semibold text-[#3f3f46]">Stack:</span>{' '}
                    {exp.stack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Flagship Projects (Top 5) */}
          <section className="mt-5">
            <h2 className="border-b border-[#e4e4e7] pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#52525b]">
              {t({
                es: 'Proyectos de Ingeniería Destacados',
                en: 'Selected Engineering Projects',
              })}
            </h2>

            <div className="mt-3 space-y-3">
              {topProjects.map((project) => {
                const topMetrics = project.metrics
                  .slice(0, 3)
                  .map((m) => `${m.value} ${t(m.label)}`)
                  .join(' · ');
                const primaryUrl =
                  project.liveUrl ?? project.repoUrl ?? project.releasesUrl;

                return (
                  <div key={project.slug} className="print-avoid-break">
                    <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-[13.5px] font-semibold text-[#0a0a0a]">
                          {t(project.title)}
                        </h3>
                        {project.badge && (
                          <span className="font-mono text-[10.5px] font-medium text-[#3730a3]">
                            [{t(project.badge)}]
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[#52525b]">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-0.5 text-[12.5px] leading-[1.48] text-[#27272a]">
                      {t(project.summary)}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[#52525b]">
                      {topMetrics && (
                        <span className="font-mono text-[#18181b]">
                          {topMetrics}
                        </span>
                      )}
                      {primaryUrl && (
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[#3f3f46] hover:underline"
                        >
                          {formatCleanUrl(primaryUrl)}
                        </a>
                      )}
                    </div>

                    <p className="mt-0.5 font-mono text-[10.5px] text-[#52525b]">
                      {project.stack.slice(0, 7).join(' · ')}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Technical Skills & Languages */}
          <section className="print-avoid-break mt-5">
            <h2 className="border-b border-[#e4e4e7] pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#52525b]">
              {t({
                es: 'Habilidades Técnicas e Idiomas',
                en: 'Technical Skills & Languages',
              })}
            </h2>

            <div className="mt-2.5 space-y-1.5 text-[12.5px] leading-[1.5] text-[#27272a]">
              {skillGroups.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-[#0a0a0a]">
                    {t(group.name)}:
                  </span>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
              <p>
                <span className="font-semibold text-[#0a0a0a]">
                  {t({ es: 'Idiomas:', en: 'Languages:' })}
                </span>{' '}
                {profile.languages
                  .map((lang) => `${t(lang.language)} (${t(lang.level)})`)
                  .join(' · ')}
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="print-avoid-break mt-5">
            <h2 className="border-b border-[#e4e4e7] pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#52525b]">
              {t({ es: 'Educación', en: 'Education' })}
            </h2>

            <div className="mt-2.5 space-y-2.5">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[#0a0a0a]">
                      {edu.institution}{' '}
                      <span className="font-normal text-[#3f3f46]">
                        — {t(edu.degree)}
                      </span>
                    </p>
                    <p className="text-[11.5px] text-[#52525b]">
                      {t(edu.status)}
                      {edu.location ? ` · ${t(edu.location)}` : ''}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#52525b]">
                    {t(edu.period)}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 5 Verifiable Certifications */}
          <section className="print-avoid-break mt-5">
            <h2 className="border-b border-[#e4e4e7] pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#52525b]">
              {t({
                es: 'Certificaciones Verificables',
                en: 'Verifiable Certifications',
              })}
            </h2>

            <ul className="mt-2.5 space-y-1.5 text-[12px] text-[#27272a]">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <span className="font-semibold text-[#0a0a0a]">
                      {cert.title}
                    </span>{' '}
                    <span className="text-[#52525b]">
                      — {cert.issuer} ({t(cert.date)})
                    </span>
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] text-[#3f3f46] hover:underline"
                  >
                    <span>ID: {cert.credentialId}</span>
                    <ExternalLink className="no-print h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
