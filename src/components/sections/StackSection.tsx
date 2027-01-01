'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Cloud,
  Cpu,
  Database,
  FileText,
  Languages,
  Layers,
  MapPin,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/context/LocaleContext';
import { skillGroups } from '@/data/experience';
import { profile } from '@/data/profile';

const GROUP_ICONS = [Layers, Cpu, Cloud, Database] as const;

export function StackSection() {
  const { t } = useLocale();

  return (
    <section
      id="stack"
      className="bg-background py-24 text-foreground md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({
                es: '03 / Capacidades Técnicas',
                en: '03 / Technical Capabilities',
              })}
            </p>
            <h2 className="editorial-display mt-3.5 text-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground">
              {t({
                es: 'Stack de ingeniería por dominio',
                en: 'Engineering stack by domain',
              })}
            </h2>
          </div>

          <p className="max-w-[38ch] text-sm leading-relaxed text-foreground-secondary md:text-right sm:text-[15px]">
            {t({
              es: 'Herramientas utilizadas en producción, arquitectura de software orientada a mantenibilidad y entregas verificadas con pruebas.',
              en: 'Production-tested tools, maintainable system architecture, and automated test discipline across web, desktop, and cloud.',
            })}
          </p>
        </div>

        {/* 4-Column Editorial Matrix */}
        <div className="grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = GROUP_ICONS[index % GROUP_ICONS.length];
            return (
              <div
                key={group.id}
                className="flex flex-col border-b border-border py-8 sm:odd:pr-6 sm:even:pl-6 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>

                <h3 className="mt-5 text-lg font-medium tracking-tight text-foreground">
                  {t(group.name)}
                </h3>

                {group.description && (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {t(group.description)}
                  </p>
                )}

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface/80 px-2.5 py-1 font-mono text-[11px] text-foreground-secondary transition-colors duration-200 hover:border-border-strong hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Languages & Mobility Bar */}
        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-border bg-surface/40 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <Languages className="h-3.5 w-3.5 text-accent-bright" />
              {t({ es: 'Idiomas', en: 'Languages' })}
            </span>
            <span className="hidden h-4 w-px bg-border sm:inline-block" />
            <div className="flex flex-wrap items-center gap-2">
              {profile.languages.map((lang) => (
                <Badge
                  key={lang.language.es}
                  variant="secondary"
                  className="bg-background px-3 py-1 text-xs font-normal text-foreground"
                >
                  <span className="font-medium">{t(lang.language)}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-foreground-secondary">
                    {t(lang.level)}
                  </span>
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-foreground-secondary">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span>{t(profile.targetLocations)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Editorial story & engineering principles sections for /about,
 * colocated here to keep strict file ownership while keeping /about a Server Component with SEO metadata.
 */
export function AboutStorySection() {
  const { t } = useLocale();

  return (
    <section className="bg-background pt-28 pb-10 text-foreground md:pt-36 md:pb-16">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {t({
            es: 'Sobre mí · Ingeniería & Enfoque',
            en: 'About · Engineering & Philosophy',
          })}
        </p>

        <h1 className="editorial-display mt-4 max-w-4xl text-[clamp(3rem,7.2vw,6rem)] text-foreground">
          {t({
            es: 'Ingeniería de software con criterio de producto.',
            en: 'Software engineering with product discipline.',
          })}
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border pt-10 md:grid-cols-12 md:gap-12">
          <div className="flex flex-col gap-4 md:col-span-4">
            <p className="text-lg font-medium tracking-tight text-foreground">
              {profile.name}{' '}
              <span className="font-mono text-sm font-normal text-muted-foreground">
                ({profile.handle})
              </span>
            </p>
            <p className="text-sm text-foreground-secondary">
              {t(profile.headline)}
            </p>
            <div className="mt-2 space-y-2 border-t border-border pt-4 text-xs text-foreground-secondary">
              <p className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{t(profile.availability)}</span>
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t(profile.targetLocations)}</span>
              </p>
            </div>
          </div>

          <div className="space-y-5 md:col-span-8">
            <p className="max-w-[54ch] text-lg leading-relaxed text-foreground sm:text-xl">
              {t(profile.shortBio)}
            </p>
            <div className="space-y-4">
              {profile.extendedBio.map((paragraph) => (
                <p
                  key={paragraph.es}
                  className="max-w-[58ch] text-[15px] leading-[1.75] text-foreground-secondary"
                >
                  {t(paragraph)}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Engineering Principles */}
        <div className="mt-20 md:mt-24">
          <div className="mb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t({
                es: 'Principios de Ingeniería',
                en: 'Engineering Principles',
              })}
            </p>
            <h2 className="editorial-display mt-3 text-[clamp(2.25rem,4.5vw,3.5rem)] text-foreground">
              {t({
                es: 'Cómo diseño y entrego sistemas',
                en: 'How I architect and ship systems',
              })}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {profile.engineeringPrinciples.map((principle, index) => (
              <article
                key={principle.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-6 transition-[border-color] duration-200 hover:border-border-strong"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-base font-medium tracking-tight text-foreground">
                    {t(principle.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
                    {t(principle.description)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutAvailabilityCta() {
  const { t } = useLocale();

  return (
    <section className="bg-background pb-24 text-foreground md:pb-32">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-border bg-surface/60 p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t(profile.availability)}
            </p>
            <h2 className="editorial-display mt-3 text-3xl text-foreground sm:text-4xl md:text-5xl">
              {t({
                es: '¿Buscas un ingeniero Full-Stack & AI para tu equipo?',
                en: 'Looking for a Full-Stack & AI engineer for your team?',
              })}
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-foreground-secondary sm:text-[15px]">
              {t({
                es: 'Disponible para posiciones Full-Stack, Frontend/Backend TypeScript o AI Engineering en Puebla, CDMX, Monterrey o 100% remoto.',
                en: 'Available for Full-Stack, TypeScript Frontend/Backend, or AI Engineering roles in Puebla, Mexico City (CDMX), Monterrey, or 100% remote.',
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                <span>{t({ es: 'Iniciar conversación', en: 'Get in touch' })}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/cv">
                <FileText className="h-4 w-4" />
                <span>{t({ es: 'Descargar CV ATS', en: 'ATS Resume' })}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
