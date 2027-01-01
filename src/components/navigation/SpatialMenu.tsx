'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Cpu,
  Factory,
  FileText,
  GraduationCap,
  Layers,
  RotateCcw,
  X,
} from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { useNavigation } from '@/context/NavigationContext';
import { profile } from '@/data/profile';
import { flagshipProjects } from '@/data/projects';
import type { LocalizedText, ProjectCaseStudy, SignalCard } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface PrimaryNavItem {
  id: 'work' | 'experience' | 'about' | 'contact';
  href: string;
  label: LocalizedText;
  eyebrow: LocalizedText;
  previewTitle: LocalizedText;
  previewDescription: LocalizedText;
  accentColor: string;
  meta: LocalizedText;
}

const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  {
    id: 'work',
    href: '/work',
    label: { es: 'Proyectos', en: 'Work' },
    eyebrow: { es: '01 / Casos de Estudio', en: '01 / Case Studies' },
    previewTitle: {
      es: '5 sistemas en producción y arquitectura',
      en: '5 production systems & case studies',
    },
    previewDescription: {
      es: 'IA en AWS Bedrock, aplicaciones desktop Rust/Tauri, plataformas SaaS y CMMS industrial.',
      en: 'AWS Bedrock AI, Rust/Tauri desktop apps, SaaS platforms, and industrial CMMS.',
    },
    accentColor: '#4F46E5',
    meta: { es: '5 Destacados · 6 Formación', en: '5 Flagship · 6 Training' },
  },
  {
    id: 'experience',
    href: '/experience',
    label: { es: 'Experiencia', en: 'Experience' },
    eyebrow: { es: '02 / Trayectoria', en: '02 / Experience' },
    previewTitle: {
      es: 'Prácticas en BPT & Ingeniería Independiente',
      en: 'BPT Internship & Independent Engineering',
    },
    previewDescription: {
      es: 'Bebidas Purificadas de Tehuacán, productos propios, Hybridge University y 5 certificaciones verificables.',
      en: 'Bebidas Purificadas de Tehuacán, independent products, Hybridge University, and 5 verified certs.',
    },
    accentColor: '#0EA5E9',
    meta: { es: '2025 – 2026 · 5 Certs', en: '2025 – 2026 · 5 Certs' },
  },
  {
    id: 'about',
    href: '/about',
    label: { es: 'Sobre mí', en: 'About' },
    eyebrow: { es: '03 / Perfil Técnico', en: '03 / Profile' },
    previewTitle: {
      es: 'Full-Stack & AI Software Engineer',
      en: 'Full-Stack & AI Software Engineer',
    },
    previewDescription: {
      es: 'De la arquitectura de datos hasta la interfaz final: TypeScript, Next.js, Rust, Python y AWS.',
      en: 'From data architecture to interface craft: TypeScript, Next.js, Rust, Python, and AWS.',
    },
    accentColor: '#8B5CF6',
    meta: { es: 'ES Nativo · EN B1 Técnico', en: 'ES Native · EN B1 Technical' },
  },
  {
    id: 'contact',
    href: '/contact',
    label: { es: 'Contacto', en: 'Contact' },
    eyebrow: { es: '04 / Disponibilidad', en: '04 / Availability' },
    previewTitle: {
      es: 'Abierto a roles Full-Stack & AI',
      en: 'Open to Full-Stack & AI roles',
    },
    previewDescription: {
      es: 'Disponible para equipos en Puebla, CDMX, Monterrey o Remoto. Respuesta directa en menos de 24 horas.',
      en: 'Available for teams in Puebla, Mexico City (CDMX), Monterrey, or Remote. Direct reply within 24 hours.',
    },
    accentColor: '#10B981',
    meta: { es: 'Puebla · CDMX · Monterrey · Remoto', en: 'Puebla · CDMX · Monterrey · Remote' },
  },
];

type MenuHoverTarget =
  | { kind: 'project'; project: ProjectCaseStudy }
  | { kind: 'route'; item: PrimaryNavItem }
  | { kind: 'signal'; signal: SignalCard }
  | {
      kind: 'utility';
      id: 'cv' | 'contact' | 'all-work';
      eyebrow: LocalizedText;
      title: LocalizedText;
      description: LocalizedText;
      accentColor: string;
    };

function SignalIcon({ icon }: { icon?: SignalCard['icon'] }) {
  const iconClass = 'h-4 w-4 stroke-[1.75]';
  switch (icon) {
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'factory':
      return <Factory className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={iconClass} aria-hidden="true" />;
    default:
      return <Layers className={iconClass} aria-hidden="true" />;
  }
}

function CenterPreviewPortal({
  target,
  pathname,
  t,
  locale,
  reducedMotion,
}: {
  target: MenuHoverTarget | null;
  pathname: string;
  t: (text: LocalizedText) => string;
  locale: 'es' | 'en';
  reducedMotion: boolean;
}) {
  const portalKey = target
    ? target.kind === 'project'
      ? `project-${target.project.slug}`
      : target.kind === 'route'
        ? `route-${target.item.id}`
        : target.kind === 'signal'
          ? `signal-${target.signal.id}`
          : `utility-${target.id}`
    : 'default-obsidian';

  return (
    <div className="relative h-[min(640px,74vh)] w-[340px] overflow-hidden rounded-[20px] bg-black shadow-[0_28px_72px_rgba(0,0,0,0.22)] ring-1 ring-black/10 xl:w-[384px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={portalKey}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, transform: 'scale(1.02)' }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, transform: 'scale(1)' }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, transform: 'scale(0.99)' }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="relative flex h-full w-full flex-col justify-between p-6 text-white"
        >
          {/* Default obsidian sculptural preview */}
          {!target ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 90% 70% at 30% 25%, rgba(79, 70, 229, 0.42) 0%, rgba(18, 11, 56, 0.35) 38%, rgba(0, 0, 0, 0.96) 78%)',
                }}
              />
              {/* Sculpted dark obsidian curves mimicking the live hero */}
              <svg
                aria-hidden="true"
                viewBox="0 0 384 640"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="menu-obsidian-1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#040408" />
                    <stop offset="45%" stopColor="#312E81" />
                    <stop offset="54%" stopColor="#818CF8" />
                    <stop offset="58%" stopColor="#FFFFFF" />
                    <stop offset="68%" stopColor="#1e1b4b" />
                    <stop offset="100%" stopColor="#020205" />
                  </linearGradient>
                  <linearGradient id="menu-obsidian-2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#05050a" />
                    <stop offset="42%" stopColor="#4F46E5" />
                    <stop offset="50%" stopColor="#C7D2FE" />
                    <stop offset="62%" stopColor="#140d3b" />
                    <stop offset="100%" stopColor="#000000" />
                  </linearGradient>
                </defs>
                <path
                  d="M -30 165 C 95 125, 165 75, 200 -30 L 270 -30 C 235 125, 145 195, -30 250 Z"
                  fill="url(#menu-obsidian-1)"
                />
                <path
                  d="M 275 -30 C 315 110, 345 190, 420 265 L 420 355 C 310 250, 265 140, 215 -30 Z"
                  fill="url(#menu-obsidian-2)"
                  opacity="0.92"
                />
                <path
                  d="M -30 430 C 125 385, 215 470, 275 670 L 195 670 C 145 510, 80 465, -30 500 Z"
                  fill="url(#menu-obsidian-2)"
                  opacity="0.9"
                />
                <path
                  d="M 420 405 C 305 465, 265 545, 240 670 L 175 670 C 205 510, 265 405, 420 330 Z"
                  fill="url(#menu-obsidian-1)"
                  opacity="0.88"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
                <span>{profile.cityCode} · MX</span>
                <span>{pathname === '/' ? 'HOME' : pathname.replace('/', '').toUpperCase()}</span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-start">
                <span className="editorial-display text-[48px] text-white">
                  {profile.firstName}
                </span>
                <span className="editorial-display pl-8 text-[48px] italic text-white/90">
                  {profile.lastName}
                </span>
                <p className="mt-4 max-w-[26ch] text-[13px] leading-relaxed text-white/70">
                  {t(profile.headline)}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-4 text-[11px] text-white/65">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {t(profile.availability)}
                </span>
                <span className="font-mono text-[10px] text-white/45">
                  {locale === 'es' ? 'Pasa el cursor' : 'Hover to preview'}
                </span>
              </div>
            </>
          ) : target.kind === 'project' ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 85% 65% at 50% 18%, ${target.project.accentColor}40 0%, rgba(10, 10, 13, 0.96) 68%)`,
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/65 uppercase">
                  {target.project.year} · {target.project.category}
                </span>
                {target.project.badge ? (
                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white">
                    {t(target.project.badge)}
                  </span>
                ) : null}
              </div>

              <div className="relative z-10 my-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-[#0a0a0d] shadow-2xl">
                <Image
                  src={target.project.image}
                  alt={t(target.project.title)}
                  fill
                  sizes="384px"
                  className="object-cover"
                />
              </div>

              <div className="relative z-10 flex flex-1 flex-col justify-end">
                <h3 className="editorial-display text-[36px] text-white">
                  {t(target.project.title)}
                </h3>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-white/75">
                  {t(target.project.tagline)}
                </p>

                {target.project.metrics.length > 0 ? (
                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/12 pt-3.5">
                    {target.project.metrics.slice(0, 2).map((metric, idx) => (
                      <div key={idx} className="flex flex-col">
                        <span className="font-mono text-[14px] font-medium text-white">
                          {metric.value}
                        </span>
                        <span className="truncate text-[11px] text-white/55">
                          {t(metric.label)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </>
          ) : target.kind === 'route' ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 85% 65% at 25% 22%, ${target.item.accentColor}42 0%, rgba(7, 7, 11, 0.98) 70%)`,
                }}
              />
              <div className="relative z-10 font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
                {t(target.item.eyebrow)}
              </div>
              <div className="relative z-10 my-auto">
                <h3 className="editorial-display text-[42px] leading-[0.98] text-white">
                  {t(target.item.previewTitle)}
                </h3>
                <p className="mt-4 text-[13.5px] leading-relaxed text-white/72">
                  {t(target.item.previewDescription)}
                </p>
              </div>
              <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-4 font-mono text-[11px] text-white/60">
                <span>{t(target.item.meta)}</span>
                <ArrowUpRight className="h-4 w-4 text-white/80" aria-hidden="true" />
              </div>
            </>
          ) : target.kind === 'signal' ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 85% 65% at 70% 25%, ${target.signal.accentColor || '#4F46E5'}40 0%, rgba(7, 7, 11, 0.98) 70%)`,
                }}
              />
              <div className="relative z-10 flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-white/60 uppercase">
                <SignalIcon icon={target.signal.icon} />
                <span>{t(target.signal.eyebrow)}</span>
              </div>

              {target.signal.previewImage ? (
                <div className="relative z-10 my-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-[#0a0a0d]">
                  <Image
                    src={target.signal.previewImage}
                    alt={t(target.signal.title)}
                    fill
                    sizes="384px"
                    className="object-cover"
                  />
                </div>
              ) : null}

              <div className="relative z-10 my-auto">
                <h3 className="editorial-display text-[36px] leading-[1.02] text-white">
                  {t(target.signal.title)}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-white/75">
                  {t(target.signal.description)}
                </p>
              </div>
              <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-4 font-mono text-[11px] text-white/65">
                <span>{target.signal.href}</span>
                <ArrowUpRight className="h-4 w-4 text-white/80" aria-hidden="true" />
              </div>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 85% 65% at 40% 25%, ${target.accentColor}40 0%, rgba(7, 7, 11, 0.98) 72%)`,
                }}
              />
              <div className="relative z-10 font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
                {t(target.eyebrow)}
              </div>
              <div className="relative z-10 my-auto">
                <h3 className="editorial-display text-[40px] leading-[1.0] text-white">
                  {t(target.title)}
                </h3>
                <p className="mt-4 text-[13.5px] leading-relaxed text-white/75">
                  {t(target.description)}
                </p>
              </div>
              <div className="relative z-10 flex items-center justify-end border-t border-white/12 pt-4 text-white/75">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function SpatialMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const { isMenuOpen, closeMenu } = useNavigation();
  const { locale, t } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;

  const [hoveredPrimaryId, setHoveredPrimaryId] = useState<string | null>(null);
  const [hoverTarget, setHoverTarget] = useState<MenuHoverTarget | null>(null);
  const [dismissedSignalIds, setDismissedSignalIds] = useState<string[]>([]);

  const visibleSignals = profile.signals
    .slice(0, 5)
    .filter((signal) => !dismissedSignalIds.includes(signal.id));

  const handleDismissSignal = (id: string) => {
    setDismissedSignalIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setHoverTarget((current) =>
      current?.kind === 'signal' && current.signal.id === id ? null : current
    );
  };

  const handleRestoreSignals = () => {
    setDismissedSignalIds([]);
  };

  const handleNavigate = (href: string) => {
    setHoveredPrimaryId(null);
    setHoverTarget(null);
    closeMenu();
    router.push(href);
  };

  return (
    <AnimatePresence>
      {isMenuOpen ? (
        <motion.div
          id="spatial-navigation-menu"
          role="dialog"
          aria-modal="true"
          aria-label={
            locale === 'es'
              ? 'Menú de navegación espacial'
              : 'Spatial navigation menu'
          }
          data-lenis-prevent
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: 'scale(0.985)' }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 1, transform: 'scale(1)' }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: 'scale(0.985)' }
          }
          transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
          className="no-print fixed inset-0 z-40 overflow-y-auto bg-white text-[#0A0A0A]"
          onMouseLeave={() => {
            setHoveredPrimaryId(null);
            setHoverTarget(null);
          }}
        >
          <div className="mx-auto flex min-h-full w-full max-w-[1440px] flex-col justify-between px-5 pt-[76px] pb-8 sm:px-7 lg:grid lg:grid-cols-[minmax(240px,1fr)_auto_minmax(265px,305px)] lg:items-center lg:gap-8 lg:pt-[72px] lg:pb-10">
            {/* Column 1: Primary Serif Links + Case Study Pills + Quick Utilities */}
            <nav
              aria-label={
                locale === 'es' ? 'Navegación principal' : 'Primary navigation'
              }
              className="flex flex-col justify-center"
            >
              <ul
                className="flex flex-col items-start gap-1"
                onMouseLeave={() => setHoveredPrimaryId(null)}
              >
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActiveRoute =
                    pathname === item.href ||
                    (item.href !== '/' && pathname.startsWith(`${item.href}/`));
                  const isHovered = hoveredPrimaryId === item.id;
                  const isSiblingDimmed =
                    hoveredPrimaryId !== null && hoveredPrimaryId !== item.id;

                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setHoveredPrimaryId(null);
                          setHoverTarget(null);
                          closeMenu();
                        }}
                        onMouseEnter={() => {
                          setHoveredPrimaryId(item.id);
                          setHoverTarget({ kind: 'route', item });
                        }}
                        onFocus={() => {
                          setHoveredPrimaryId(item.id);
                          setHoverTarget({ kind: 'route', item });
                        }}
                        className={cn(
                          'font-serif text-[30px] leading-[1.22] tracking-[-0.02em] xl:text-[34px]',
                          'inline-block transition-[color,opacity,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.98]',
                          isHovered
                            ? 'text-black underline decoration-[1.25px] underline-offset-[5px]'
                            : isSiblingDimmed
                              ? 'text-black/35'
                              : isActiveRoute
                                ? 'text-black underline decoration-black/40 decoration-[1px] underline-offset-[5px]'
                                : 'text-[#0A0A0A] hover:text-black'
                        )}
                      >
                        {t(item.label)}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Case Studies Pills */}
              <div className="mt-7">
                <p className="mb-2.5 text-[11px] font-medium tracking-[0.03em] text-black/45">
                  {locale === 'es' ? 'Casos de Estudio' : 'Case Studies'}
                </p>

                <div className="flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                  {flagshipProjects.map((project) => {
                    const href = `/work/${project.slug}`;
                    const isCurrent = pathname === href;
                    const isPreviewed =
                      hoverTarget?.kind === 'project' &&
                      hoverTarget.project.slug === project.slug;

                    return (
                      <Link
                        key={project.slug}
                        href={href}
                        onClick={() => {
                          setHoverTarget(null);
                          closeMenu();
                        }}
                        onMouseEnter={() =>
                          setHoverTarget({ kind: 'project', project })
                        }
                        onFocus={() =>
                          setHoverTarget({ kind: 'project', project })
                        }
                        className={cn(
                          'inline-flex w-fit items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] leading-none',
                          'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]',
                          isPreviewed || isCurrent
                            ? 'border-[#0A0A0A] bg-[#E5E7EB] text-[#0A0A0A]'
                            : 'border-transparent bg-[#F2F4F7] text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#E5E7EB]'
                        )}
                      >
                        <span>{t(project.shortTitle)}</span>
                      </Link>
                    );
                  })}

                  <Link
                    href="/work"
                    onClick={() => {
                      setHoverTarget(null);
                      closeMenu();
                    }}
                    onMouseEnter={() =>
                      setHoverTarget({
                        kind: 'utility',
                        id: 'all-work',
                        eyebrow: { es: 'Índice Completo', en: 'Full Index' },
                        title: {
                          es: 'Todos los proyectos y formación',
                          en: 'All projects & foundations',
                        },
                        description: {
                          es: 'Explora los 5 casos de estudio destacados más los 6 proyectos de formación filtrables por área.',
                          en: 'Explore all 5 flagship case studies plus 6 training projects filterable by domain.',
                        },
                        accentColor: '#4F46E5',
                      })
                    }
                    className="inline-flex w-fit items-center gap-1 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-[13px] leading-none text-[#0A0A0A] transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white active:scale-[0.97]"
                  >
                    <span>
                      {locale === 'es' ? 'Todos los proyectos' : 'All Work'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Quick Links: CV ATS & Contact */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-black/10 pt-4">
                <Link
                  href="/cv"
                  onClick={() => {
                    setHoverTarget(null);
                    closeMenu();
                  }}
                  onMouseEnter={() =>
                    setHoverTarget({
                      kind: 'utility',
                      id: 'cv',
                      eyebrow: { es: 'Formato Reclutadores', en: 'Recruiter Ready' },
                      title: {
                        es: 'Currículum ATS descargable en PDF',
                        en: 'ATS Resume printable to PDF',
                      },
                      description: {
                        es: 'Versión limpia de 1–2 páginas en Español o Inglés sincronizada con todos los proyectos y certificaciones.',
                        en: 'Clean 1–2 page resume in Spanish or English synced with all projects and verified credentials.',
                      },
                      accentColor: '#10B981',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/14 bg-[#F4F4F6] px-3 py-1.5 font-mono text-[11px] font-medium text-[#0A0A0A] transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#0A0A0A] hover:bg-[#E5E7EB] active:scale-[0.97]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CV (ATS)</span>
                </Link>

                <Link
                  href="/contact"
                  onClick={() => {
                    setHoverTarget(null);
                    closeMenu();
                  }}
                  onMouseEnter={() =>
                    setHoverTarget({
                      kind: 'utility',
                      id: 'contact',
                      eyebrow: { es: 'Disponibilidad Directa', en: 'Direct Availability' },
                      title: {
                        es: 'Abierto a roles Full-Stack & AI',
                        en: 'Open to Full-Stack & AI roles',
                      },
                      description: {
                        es: 'Disponible para equipos en Puebla, CDMX, Monterrey o en modalidad remota. Respuesta directa en menos de 24 horas.',
                        en: 'Available for teams in Puebla, Mexico City (CDMX), Monterrey, or remote roles. Direct reply within 24 hours.',
                      },
                      accentColor: '#6366F1',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/14 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#0A0A0A] transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#0A0A0A] hover:bg-[#F4F4F6] active:scale-[0.97]"
                >
                  <span>{locale === 'es' ? 'Contacto' : 'Contact'}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </nav>

            {/* Column 2 (Desktop): Vertical Live Preview Portal */}
            <div className="hidden lg:flex lg:items-center lg:justify-center">
              <CenterPreviewPortal
                target={hoverTarget}
                pathname={pathname}
                t={t}
                locale={locale}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Column 3: Dismissible Recruiter Signal Cards */}
            <aside
              aria-label={
                locale === 'es'
                  ? 'Señales destacadas para reclutadores'
                  : 'Recruiter highlight cards'
              }
              className="mt-8 flex flex-col justify-center lg:mt-0"
            >
              <div className="mb-2.5 flex items-center justify-between lg:hidden">
                <p className="text-[11px] font-medium tracking-[0.03em] text-black/45">
                  {locale === 'es' ? 'Destacados' : 'Highlights'}
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <AnimatePresence initial={false}>
                  {visibleSignals.map((signal) => (
                    <motion.div
                      key={signal.id}
                      layout={!reducedMotion}
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, transform: 'scale(0.96)' }
                      }
                      animate={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 1, transform: 'scale(1)' }
                      }
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, transform: 'scale(0.94)' }
                      }
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      onMouseEnter={() =>
                        setHoverTarget({ kind: 'signal', signal })
                      }
                      className="group relative rounded-xl border border-black/[0.05] bg-[#F4F4F6] p-3.5 transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:border-black/18 hover:bg-[#ECEEF2]"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-medium tracking-[0.03em] text-black/50">
                          {t(signal.eyebrow)}
                        </span>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleDismissSignal(signal.id);
                          }}
                          aria-label={
                            locale === 'es'
                              ? `Descartar tarjeta ${t(signal.title)}`
                              : `Dismiss card ${t(signal.title)}`
                          }
                          className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-black/40 transition-[background-color,color,transform] duration-150 hover:bg-black/10 hover:text-black active:scale-90"
                        >
                          <X className="h-3 w-3 stroke-[2]" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleNavigate(signal.href)}
                        className="flex w-full cursor-pointer items-start gap-3 text-left"
                      >
                        {signal.previewImage ? (
                          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-black">
                            <Image
                              src={signal.previewImage}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] text-white"
                            style={
                              signal.accentColor
                                ? {
                                    boxShadow: `inset 0 0 0 1px ${signal.accentColor}55`,
                                  }
                                : undefined
                            }
                          >
                            <SignalIcon icon={signal.icon} />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-1">
                            <p className="text-[12.5px] font-medium leading-snug text-[#0A0A0A]">
                              {t(signal.title)}
                            </p>
                            <ArrowUpRight
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-black/35 transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-black/60">
                            {t(signal.description)}
                          </p>
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {visibleSignals.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-black/15 bg-[#F4F4F6]/60 px-4 py-6 text-center">
                    <p className="text-[12px] text-black/55">
                      {locale === 'es'
                        ? 'Todas las tarjetas han sido descartadas.'
                        : 'All highlight cards dismissed.'}
                    </p>
                    <button
                      type="button"
                      onClick={handleRestoreSignals}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/20 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#0A0A0A] transition-[background-color,border-color,transform] duration-150 hover:border-black hover:bg-[#0A0A0A] hover:text-white active:scale-[0.97]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {locale === 'es'
                          ? 'Restaurar tarjetas'
                          : 'Restore highlights'}
                      </span>
                    </button>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
