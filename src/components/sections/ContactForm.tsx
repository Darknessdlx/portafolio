'use client';

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useLocale } from '@/context/LocaleContext';
import { profile } from '@/data/profile';
import { contactSchema } from '@/lib/contact-schema';
import { cn } from '@/lib/utils';

interface ContactFormState {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'company' | 'message', string>>;

const INITIAL_VALUES: ContactFormState = {
  name: '',
  email: '',
  company: '',
  message: '',
  website: '',
};

export function ContactForm() {
  const { locale, t } = useLocale();
  const [values, setValues] = useState<ContactFormState>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'fallback' | 'error'
  >('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success(
        t({
          es: `Correo copiado: ${profile.email}`,
          en: `Email copied: ${profile.email}`,
        })
      );
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      toast.error(
        t({
          es: 'No se pudo copiar automáticamente. Usa el enlace de correo directo.',
          en: 'Could not copy automatically. Use the direct email link instead.',
        })
      );
    }
  };

  const handleChange =
    (field: keyof ContactFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (field !== 'website' && fieldErrors[field]) {
        setFieldErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
      if (submitStatus === 'error' || submitStatus === 'fallback') {
        setSubmitStatus('idle');
        setServerError(null);
      }
    };

  const buildMailtoHref = () => {
    const subjectParts = [
      locale === 'es' ? 'Contacto desde Portafolio' : 'Portfolio Inquiry',
      values.company.trim() ? `— ${values.company.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const bodyLines = [
      values.name.trim()
        ? `${locale === 'es' ? 'Nombre' : 'Name'}: ${values.name.trim()}`
        : null,
      values.company.trim()
        ? `${locale === 'es' ? 'Empresa' : 'Company'}: ${values.company.trim()}`
        : null,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      '',
      values.message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    return `mailto:${profile.email}?subject=${encodeURIComponent(subjectParts)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const mapLocalizedFieldError = (
    field: 'name' | 'email' | 'company' | 'message',
    fallbackMessage: string
  ): string => {
    if (locale === 'en') return fallbackMessage;
    switch (field) {
      case 'name':
        return 'Ingresa tu nombre (mínimo 2 caracteres).';
      case 'email':
        return 'Ingresa una dirección de correo válida.';
      case 'company':
        return 'El nombre de empresa debe tener máximo 120 caracteres.';
      case 'message':
        return 'Cuéntame un poco más (mínimo 10 caracteres).';
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          key === 'name' ||
          key === 'email' ||
          key === 'company' ||
          key === 'message'
        ) {
          if (!nextErrors[key]) {
            nextErrors[key] = mapLocalizedFieldError(key, issue.message);
          }
        }
      }
      setFieldErrors(nextErrors);
      toast.error(
        t({
          es: 'Revisa los campos resaltados antes de enviar.',
          en: 'Please review the highlighted fields before sending.',
        })
      );
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(parsed.data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setValues(INITIAL_VALUES);
        toast.success(
          t({
            es: 'Mensaje enviado. Te responderé muy pronto.',
            en: 'Message sent. I will get back to you shortly.',
          })
        );
        return;
      }

      // Static preview or Cloudflare Pages Function not mounted locally
      if (response.status === 404 || response.status === 405) {
        setSubmitStatus('fallback');
        toast.info(
          t({
            es: 'Modo estático detectado: puedes enviar tu mensaje en 1 clic por correo directo.',
            en: 'Static preview detected: send your message in 1 click via direct email.',
          })
        );
        return;
      }

      let errorMessage = t({
        es: 'No se pudo enviar el mensaje en este momento. Puedes escribirme directo por correo.',
        en: 'Could not send your message right now. You can email me directly below.',
      });

      try {
        const payload = (await response.json()) as { error?: string };
        if (payload?.error) {
          errorMessage = payload.error;
        }
      } catch {
        // Keep generic message
      }

      setServerError(errorMessage);
      setSubmitStatus('error');
      toast.error(errorMessage);
    } catch {
      setSubmitStatus('fallback');
      toast.error(
        t({
          es: 'El endpoint de envío no está disponible en este entorno. Usa el botón de correo directo.',
          en: 'The contact endpoint is unavailable in this environment. Use the direct email fallback below.',
        })
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialProfiles = profile.socials.filter((item) => item.id !== 'email');

  return (
    <section className="bg-background pt-28 pb-24 text-foreground md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Intro & Recruiter Fast Actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {t({
                  es: 'Contacto Directo · Reclutadores & Equipos',
                  en: 'Direct Contact · Recruiters & Teams',
                })}
              </p>

              <h1 className="editorial-display mt-4 text-[clamp(2.85rem,6.5vw,5.25rem)] text-foreground">
                {t({
                  es: 'Hablemos de tu próximo sistema.',
                  en: "Let's talk about your next system.",
                })}
              </h1>

              <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-foreground-secondary">
                {t({
                  es: 'Disponible para roles Full-Stack, Ingeniería de Software (TypeScript / React / Node / Rust) e IA aplicada en AWS. Respuesta habitual en menos de 24 h.',
                  en: 'Available for Full-Stack, Software Engineering (TypeScript / React / Node / Rust), and applied AWS AI roles. Typical reply within 24 hours.',
                })}
              </p>

              {/* Availability Pill */}
              <div className="mt-7 flex flex-col gap-2.5 rounded-2xl border border-border bg-surface/50 p-5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span>{t(profile.availability)}</span>
                </div>
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{t(profile.targetLocations)}</span>
                </p>
              </div>

              {/* 1-Click Copy Email + Direct mailto */}
              <div className="mt-5 rounded-2xl border border-border bg-surface/50 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t({ es: 'Correo electrónico directo', en: 'Direct email' })}
                </p>
                <p className="mt-1.5 break-all font-mono text-sm text-foreground sm:text-base">
                  {profile.email}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={handleCopyEmail}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{t({ es: 'Copiado', en: 'Copied' })}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>
                          {t({ es: 'Copiar correo', en: 'Copy email' })}
                        </span>
                      </>
                    )}
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href={`mailto:${profile.email}`}>
                      <Mail className="h-3.5 w-3.5" />
                      <span>
                        {t({ es: 'Abrir correo', en: 'Open mail app' })}
                      </span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Social & CV Hairline Links */}
            <div className="mt-10 border-t border-border">
              {socialProfiles.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-border py-4 transition-colors duration-200 hover:text-accent-bright"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent-bright">
                      {social.label}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright" />
                </a>
              ))}

              <Link
                href="/cv"
                className="group flex items-center justify-between border-b border-border py-4 transition-colors duration-200 hover:text-accent-bright"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-muted-foreground group-hover:text-accent-bright" />
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent-bright">
                      {t({
                        es: 'Currículum ATS (PDF / Imprimible)',
                        en: 'ATS Resume (PDF / Printable)',
                      })}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      /cv · ES / EN
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright" />
              </Link>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-surface/50 p-6 sm:p-8 md:p-10">
              {submitStatus === 'success' ? (
                <div className="flex flex-col items-start py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="editorial-display mt-6 text-3xl text-foreground sm:text-4xl">
                    {t({
                      es: 'Gracias por escribirme.',
                      en: 'Thank you for reaching out.',
                    })}
                  </h2>
                  <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-foreground-secondary">
                    {t({
                      es: 'Tu mensaje fue entregado correctamente. Revisaré los detalles y responderé a tu correo en menos de 24 horas.',
                      en: 'Your message has been delivered successfully. I will review the details and reply to your email within 24 hours.',
                    })}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSubmitStatus('idle')}
                    >
                      {t({
                        es: 'Enviar otro mensaje',
                        en: 'Send another message',
                      })}
                    </Button>
                    <Button asChild variant="secondary">
                      <Link href="/work">
                        {t({
                          es: 'Explorar casos de estudio',
                          en: 'Explore case studies',
                        })}
                      </Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                      {t({
                        es: 'Envía un mensaje directo',
                        en: 'Send a direct message',
                      })}
                    </h2>
                    <p className="mt-1.5 text-sm text-foreground-secondary">
                      {t({
                        es: 'Comparte el rol, equipo o proyecto y coordinamos una llamada técnica.',
                        en: 'Share the role, team, or project details and we can schedule a technical chat.',
                      })}
                    </p>
                  </div>

                  {/* Visually hidden anti-spam honeypot */}
                  <div
                    className="pointer-events-none fixed -left-[9999px] top-0 h-0 w-0 overflow-hidden opacity-0"
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={handleChange('website')}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-[0.12em] text-foreground-secondary"
                      >
                        {t({ es: 'Nombre *', en: 'Name *' })}
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder={t({
                          es: 'Tu nombre completo',
                          en: 'Your full name',
                        })}
                        value={values.name}
                        onChange={handleChange('name')}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={
                          fieldErrors.name ? 'contact-name-error' : undefined
                        }
                        className={cn(
                          'bg-background',
                          fieldErrors.name && 'border-destructive'
                        )}
                      />
                      {fieldErrors.name && (
                        <p
                          id="contact-name-error"
                          className="text-xs text-destructive"
                        >
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium uppercase tracking-[0.12em] text-foreground-secondary"
                      >
                        {t({ es: 'Correo *', en: 'Email *' })}
                      </label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder={t({
                          es: 'nombre@empresa.com',
                          en: 'name@company.com',
                        })}
                        value={values.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? 'contact-email-error' : undefined
                        }
                        className={cn(
                          'bg-background',
                          fieldErrors.email && 'border-destructive'
                        )}
                      />
                      {fieldErrors.email && (
                        <p
                          id="contact-email-error"
                          className="text-xs text-destructive"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-foreground-secondary"
                    >
                      {t({
                        es: 'Empresa o Equipo (Opcional)',
                        en: 'Company or Team (Optional)',
                      })}
                    </label>
                    <Input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder={t({
                        es: 'Ej. Startup SaaS, Equipo de Ingeniería...',
                        en: 'e.g. SaaS Startup, Engineering Team...',
                      })}
                      value={values.company}
                      onChange={handleChange('company')}
                      aria-invalid={Boolean(fieldErrors.company)}
                      className={cn(
                        'bg-background',
                        fieldErrors.company && 'border-destructive'
                      )}
                    />
                    {fieldErrors.company && (
                      <p className="text-xs text-destructive">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-foreground-secondary"
                    >
                      {t({ es: 'Mensaje *', en: 'Message *' })}
                    </label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder={t({
                        es: 'Cuéntame sobre la vacante, el stack o el reto técnico...',
                        en: 'Tell me about the role, tech stack, or engineering challenge...',
                      })}
                      value={values.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message
                          ? 'contact-message-error'
                          : undefined
                      }
                      className={cn(
                        'bg-background',
                        fieldErrors.message && 'border-destructive'
                      )}
                    />
                    {fieldErrors.message && (
                      <p
                        id="contact-message-error"
                        className="text-xs text-destructive"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Graceful Static / Error Fallback Banner */}
                  {(submitStatus === 'fallback' || submitStatus === 'error') && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-border-strong bg-background p-4"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
                        <div className="space-y-3">
                          <p className="text-sm text-foreground">
                            {submitStatus === 'fallback'
                              ? t({
                                  es: 'El servicio /api/contact requiere Cloudflare Pages Functions activo. Tu mensaje sigue intacto: puedes enviarlo en 1 clic desde tu cliente de correo.',
                                  en: 'The /api/contact endpoint requires Cloudflare Pages Functions. Your draft is preserved—send it in 1 click using your email client.',
                                })
                              : serverError}
                          </p>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <Button asChild size="sm" variant="default">
                              <a href={buildMailtoHref()}>
                                <Mail className="h-3.5 w-3.5" />
                                <span>
                                  {t({
                                    es: 'Enviar por correo con mi borrador',
                                    en: 'Open email with my draft',
                                  })}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={handleCopyEmail}
                            >
                              <Copy className="h-3.5 w-3.5" />
                              <span>{profile.email}</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {t({
                        es: 'Entrega directa vía Resend · Sin spam',
                        en: 'Direct delivery via Resend · Zero spam',
                      })}
                    </p>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>
                            {t({ es: 'Enviando...', en: 'Sending...' })}
                          </span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>
                            {t({ es: 'Enviar mensaje', en: 'Send message' })}
                          </span>
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
