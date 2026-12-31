'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { useLocale } from '@/context/LocaleContext';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

export function Footer() {
  const { locale, toggleLocale, t } = useLocale();
  const [copied, setCopied] = useState(false);

  const githubSocial = profile.socials.find((s) => s.id === 'github');
  const linkedinSocial = profile.socials.find((s) => s.id === 'linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success(
        locale === 'es'
          ? `Correo copiado: ${profile.email}`
          : `Email copied: ${profile.email}`
      );
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error(
        locale === 'es'
          ? 'No se pudo copiar automáticamente. Usa el enlace directo.'
          : 'Could not copy automatically. Use the direct link.'
      );
    }
  };

  const actionRows = [
    {
      href: '/contact',
      label: locale === 'es' ? 'Enviar mensaje' : 'Start a conversation',
      meta: locale === 'es' ? 'Respuesta < 24h' : 'Reply < 24h',
    },
    {
      href: '/cv',
      label:
        locale === 'es'
          ? 'Descargar CV (ATS)'
          : 'Download Resume (ATS)',
      meta: 'PDF · ES / EN',
    },
    {
      href: '/work',
      label:
        locale === 'es' ? 'Explorar proyectos' : 'Explore all work',
      meta:
        locale === 'es' ? '5 Casos · 6 Formación' : '5 Cases · 6 Labs',
    },
  ];

  const navLinks = [
    { href: '/work', label: locale === 'es' ? 'Proyectos' : 'Work' },
    { href: '/experience', label: locale === 'es' ? 'Experiencia' : 'Experience' },
    { href: '/about', label: locale === 'es' ? 'Sobre mí' : 'About' },
    { href: '/contact', label: locale === 'es' ? 'Contacto' : 'Contact' },
  ];

  return (
    <footer className="no-print relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Subtle Metalab obsidian-indigo radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[min(920px,120vw)] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(79, 70, 229, 0.24) 0%, rgba(18, 11, 56, 0.14) 45%, rgba(0, 0, 0, 0) 76%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 pt-20 pb-12 sm:px-8 lg:px-12 lg:pt-28">
        {/* Top Editorial Split: Monumental Serif Left + 3 Hairline Action Rows Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-white/60">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              <span>{t(profile.availability)}</span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span>{t(profile.targetLocations)}</span>
            </div>

            <h2 className="editorial-display text-[clamp(3.1rem,6.8vw,5.75rem)] text-white">
              {locale === 'es' ? (
                <>
                  <span className="block">¿Construimos</span>
                  <span className="block italic text-white/92">algo juntos?</span>
                </>
              ) : (
                <>
                  <span className="block">Let&apos;s build</span>
                  <span className="block italic text-white/92">something real.</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-col border-t border-white/14">
              {actionRows.map((row) => (
                <Link
                  key={row.href}
                  href={row.href}
                  className="group flex items-center justify-between gap-4 border-b border-white/14 py-5 transition-[border-color,color] duration-150 ease-[var(--ease-out)] hover:border-white/50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="text-[18px] font-normal tracking-[-0.015em] text-white/90 transition-colors duration-150 group-hover:text-white sm:text-[21px]">
                      {row.label}
                    </span>
                    <span className="font-mono text-[11px] text-white/45 transition-colors duration-150 group-hover:text-white/70">
                      {row.meta}
                    </span>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Columns: Socials, Navigation, Meta */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-20">
          {/* Column 1: Socials + 1-click Email Copy */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-white/45 uppercase">
              Socials
            </p>
            <div className="flex flex-col items-start gap-2 text-[14px]">
              {githubSocial ? (
                <a
                  href={githubSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 transition-colors duration-150 hover:text-white"
                >
                  <span>GitHub</span>
                  <span className="font-mono text-[11px] text-white/45">
                    {githubSocial.handle}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/45" aria-hidden="true" />
                </a>
              ) : null}

              {linkedinSocial ? (
                <a
                  href={linkedinSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 transition-colors duration-150 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/45" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={handleCopyEmail}
                className={cn(
                  'mt-0.5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3 py-1 font-mono text-[12px] text-white/85',
                  'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-white hover:bg-white/[0.14] hover:text-white active:scale-[0.97]'
                )}
              >
                <span>{profile.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-white/45 uppercase">
              {locale === 'es' ? 'Navegación' : 'Navigation'}
            </p>
            <nav
              aria-label={
                locale === 'es' ? 'Navegación del pie de página' : 'Footer navigation'
              }
              className="flex flex-col items-start gap-2 text-[14px]"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/80 transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Meta */}
          <div className="flex flex-col justify-between gap-4 sm:items-end sm:text-right">
            <div className="flex flex-col gap-2 sm:items-end">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-white/45 uppercase">
                Meta
              </p>
              <p className="text-[14px] text-white/80">
                Puebla, MX · {profile.handle}
              </p>
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/80 transition-[background-color,border-color,color,transform] duration-150 hover:border-white hover:text-white active:scale-[0.97]"
              >
                <span className={locale === 'es' ? 'font-semibold text-white' : 'opacity-45'}>
                  ES
                </span>
                <span className="opacity-35">/</span>
                <span className={locale === 'en' ? 'font-semibold text-white' : 'opacity-45'}>
                  EN
                </span>
              </button>
            </div>

            <p className="font-mono text-[11px] text-white/45">
              © 2026 {profile.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
