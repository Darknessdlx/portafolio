import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestOptions, onRequestPost } from '../../functions/api/contact';
import {
  certifications,
  education,
  experiences,
  skillGroups,
} from '@/data/experience';
import { profile } from '@/data/profile';
import {
  flagshipProjects,
  getNextProject,
  getProjectBySlug,
  secondaryProjects,
} from '@/data/projects';
import { uiCopy } from '@/data/translations';
import { contactSchema } from '@/lib/contact-schema';
import type { LocalizedText } from '@/types/portfolio';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function expectLocalizedNonEmpty(text: LocalizedText, label: string) {
  expect(text.es.trim().length, `${label}.es should be non-empty`).toBeGreaterThan(0);
  expect(text.en.trim().length, `${label}.en should be non-empty`).toBeGreaterThan(0);
}

function resolvePublicFile(assetPath: string): string {
  const relativePath = assetPath.replace(/^\/+/, '');
  return path.join(PUBLIC_DIR, relativePath);
}

describe('Portfolio Profile Data', () => {
  it('contains accurate identity, bilingual hero lines, languages, and 5 recruiter signals', () => {
    expect(profile.name).toBe('Bryan Benitez');
    expect(profile.handle).toBe('Darknessdlx');
    expect(profile.email).toBe('darknessdlx@gmail.com');
    expect(profile.timezone).toBe('America/Mexico_City');
    expect(profile.cityCode).toBe('PUE');

    expect(profile.heroHeadlineLines.es).toHaveLength(2);
    expect(profile.heroHeadlineLines.en).toHaveLength(2);
    for (const line of [
      ...profile.heroHeadlineLines.es,
      ...profile.heroHeadlineLines.en,
    ]) {
      expect(line.trim().length).toBeGreaterThan(0);
    }

    expectLocalizedNonEmpty(profile.location, 'profile.location');
    expectLocalizedNonEmpty(profile.availability, 'profile.availability');
    expectLocalizedNonEmpty(profile.headline, 'profile.headline');
    expectLocalizedNonEmpty(profile.heroSubtitle, 'profile.heroSubtitle');
    expectLocalizedNonEmpty(profile.shortBio, 'profile.shortBio');
    expect(profile.extendedBio.length).toBeGreaterThanOrEqual(3);
    expect(profile.engineeringPrinciples.length).toBeGreaterThanOrEqual(4);

    // Languages: Spanish Native + English B1
    expect(profile.languages).toHaveLength(2);
    expect(profile.languages[1].level.es).toContain('B1');
    expect(profile.languages[1].level.en).toContain('B1');

    // Signals: 5 recruiter signal cards with valid preview images on disk
    expect(profile.signals).toHaveLength(5);
    const signalIds = new Set(profile.signals.map((s) => s.id));
    expect(signalIds.size).toBe(5);
    for (const signal of profile.signals) {
      expectLocalizedNonEmpty(signal.eyebrow, `signal.${signal.id}.eyebrow`);
      expectLocalizedNonEmpty(signal.title, `signal.${signal.id}.title`);
      expectLocalizedNonEmpty(
        signal.description,
        `signal.${signal.id}.description`
      );
      expect(signal.href.startsWith('/')).toBe(true);
      if (signal.previewImage) {
        const filePath = resolvePublicFile(signal.previewImage);
        expect(
          fs.existsSync(filePath),
          `Signal preview image missing on disk: ${signal.previewImage}`
        ).toBe(true);
      }
    }
  });
});

describe('Flagship & Secondary Projects Data', () => {
  it('defines the exact 5 flagship projects in order with alternating layout variants 1,2,3,1,2', () => {
    expect(flagshipProjects).toHaveLength(5);

    const slugs = flagshipProjects.map((project) => project.slug);
    expect(slugs).toEqual([
      'docops-copilot',
      'kick-system',
      'bpt-operations',
      'dojang-control',
      'silbato-pro',
    ]);
    expect(new Set(slugs).size).toBe(5);

    const variants = flagshipProjects.map((project) => project.layoutVariant);
    expect(variants).toEqual([1, 2, 3, 1, 2]);
  });

  it('has complete bilingual copy, valid metrics, architecture steps, and existing disk images for every flagship project', () => {
    for (const project of flagshipProjects) {
      expectLocalizedNonEmpty(project.title, `${project.slug}.title`);
      expectLocalizedNonEmpty(project.shortTitle, `${project.slug}.shortTitle`);
      expectLocalizedNonEmpty(project.tagline, `${project.slug}.tagline`);
      expectLocalizedNonEmpty(project.summary, `${project.slug}.summary`);
      expectLocalizedNonEmpty(project.role, `${project.slug}.role`);
      expectLocalizedNonEmpty(project.problem, `${project.slug}.problem`);
      expectLocalizedNonEmpty(project.solution, `${project.slug}.solution`);

      expect(project.deliverables.length).toBeGreaterThanOrEqual(3);
      for (const deliverable of project.deliverables) {
        expectLocalizedNonEmpty(deliverable, `${project.slug}.deliverable`);
      }

      expect(project.stack.length).toBeGreaterThanOrEqual(5);
      expect(project.metrics.length).toBeGreaterThanOrEqual(3);
      for (const metric of project.metrics) {
        expect(metric.value.trim().length).toBeGreaterThan(0);
        expectLocalizedNonEmpty(metric.label, `${project.slug}.metric`);
      }

      expect(project.architectureSteps.length).toBeGreaterThanOrEqual(4);
      for (const step of project.architectureSteps) {
        expect(step.id.trim().length).toBeGreaterThan(0);
        expectLocalizedNonEmpty(step.label, `${project.slug}.${step.id}.label`);
        expectLocalizedNonEmpty(
          step.description,
          `${project.slug}.${step.id}.description`
        );
      }

      expect(project.technicalDecisions.length).toBeGreaterThanOrEqual(3);
      for (const decision of project.technicalDecisions) {
        expectLocalizedNonEmpty(decision, `${project.slug}.decision`);
      }

      expect(project.outcomes.length).toBeGreaterThanOrEqual(3);
      for (const outcome of project.outcomes) {
        expectLocalizedNonEmpty(outcome, `${project.slug}.outcome`);
      }

      // Check primary and secondary images exist on disk under public/
      expect(project.image.startsWith('/projects/')).toBe(true);
      const primaryImagePath = resolvePublicFile(project.image);
      expect(
        fs.existsSync(primaryImagePath),
        `Missing primary image: ${project.image}`
      ).toBe(true);
      expect(fs.statSync(primaryImagePath).size).toBeGreaterThan(0);

      if (project.secondaryImage) {
        expect(project.secondaryImage.startsWith('/projects/')).toBe(true);
        const secondaryImagePath = resolvePublicFile(project.secondaryImage);
        expect(
          fs.existsSync(secondaryImagePath),
          `Missing secondary image: ${project.secondaryImage}`
        ).toBe(true);
        expect(fs.statSync(secondaryImagePath).size).toBeGreaterThan(0);
      }

      for (const url of [project.liveUrl, project.repoUrl, project.releasesUrl]) {
        if (url) {
          expect(url.startsWith('https://')).toBe(true);
        }
      }
    }

    // Specific flagship requirements check
    const docops = getProjectBySlug('docops-copilot');
    expect(docops?.visibility).toBe('public');
    expect(docops?.liveUrl).toBe('https://main.d2t6gx5jglrwdx.amplifyapp.com');
    expect(docops?.repoUrl).toBe('https://github.com/Darknessdlx/docops-copilot');

    const kick = getProjectBySlug('kick-system');
    expect(kick?.visibility).toBe('hybrid');
    expect(kick?.secondaryImage).toBe('/projects/kick-system-web.png');
    expect(kick?.releasesUrl).toBe(
      'https://github.com/Darknessdlx/kick-system-releases'
    );

    const bpt = getProjectBySlug('bpt-operations');
    expect(bpt?.visibility).toBe('private');
    expect(bpt?.client?.es).toContain('Bebidas Purificadas de Tehuacán');
    expect(bpt?.confidentialityNote).toBeDefined();
    if (bpt?.confidentialityNote) {
      expectLocalizedNonEmpty(
        bpt.confidentialityNote,
        'bpt-operations.confidentialityNote'
      );
    }
  });

  it('provides 6 well-formed secondary foundation/training projects', () => {
    expect(secondaryProjects).toHaveLength(6);
    const ids = new Set(secondaryProjects.map((p) => p.id));
    expect(ids.size).toBe(6);

    for (const item of secondaryProjects) {
      expectLocalizedNonEmpty(item.title, `secondary.${item.id}.title`);
      expectLocalizedNonEmpty(item.summary, `secondary.${item.id}.summary`);
      expect(item.stack.length).toBeGreaterThanOrEqual(3);
      if (item.liveUrl) expect(item.liveUrl.startsWith('https://')).toBe(true);
      if (item.repoUrl) expect(item.repoUrl.startsWith('https://')).toBe(true);
    }
  });

  it('resolves getProjectBySlug and getNextProject cleanly including wrap-around', () => {
    for (const project of flagshipProjects) {
      expect(getProjectBySlug(project.slug)).toEqual(project);
    }
    expect(getProjectBySlug('non-existent-slug')).toBeUndefined();

    expect(getNextProject('docops-copilot').slug).toBe('kick-system');
    expect(getNextProject('kick-system').slug).toBe('bpt-operations');
    expect(getNextProject('dojang-control').slug).toBe('silbato-pro');
    // Wrap-around from last to first
    expect(getNextProject('silbato-pro').slug).toBe('docops-copilot');
    // Safe fallback for unknown slug
    expect(getNextProject('unknown-slug').slug).toBe('docops-copilot');
  });
});

describe('Experience, Education, Certifications & Skills Data', () => {
  it('validates experiences, education, skill groups, and all 5 verifiable certifications', () => {
    expect(experiences).toHaveLength(2);
    expect(experiences[0].organization).toContain(
      'Bebidas Purificadas de Tehuacán'
    );
    expect(experiences[0].relatedProjectSlugs).toEqual(['bpt-operations']);

    const validSlugs = new Set(flagshipProjects.map((p) => p.slug));
    for (const exp of experiences) {
      expectLocalizedNonEmpty(exp.role, `exp.${exp.id}.role`);
      expectLocalizedNonEmpty(exp.period, `exp.${exp.id}.period`);
      expectLocalizedNonEmpty(exp.summary, `exp.${exp.id}.summary`);
      expect(exp.highlights.length).toBeGreaterThanOrEqual(4);
      for (const related of exp.relatedProjectSlugs ?? []) {
        expect(validSlugs.has(related)).toBe(true);
      }
    }

    expect(education).toHaveLength(2);
    expect(education[0].institution).toBe('Hybridge University');
    expect(education[1].institution).toContain('Alura Latam');

    expect(certifications).toHaveLength(5);
    const certIds = new Set(certifications.map((c) => c.credentialId));
    expect(certIds.size).toBe(5);
    for (const cert of certifications) {
      expect(cert.title.trim().length).toBeGreaterThan(0);
      expect(cert.issuer.trim().length).toBeGreaterThan(0);
      expect(cert.credentialId.trim().length).toBeGreaterThan(8);
      expect(cert.credentialUrl.startsWith('https://')).toBe(true);
      expect(() => new URL(cert.credentialUrl)).not.toThrow();
      expectLocalizedNonEmpty(cert.date, `cert.${cert.id}.date`);
      expect(cert.skills.length).toBeGreaterThan(0);
    }

    expect(skillGroups).toHaveLength(4);
    for (const group of skillGroups) {
      expectLocalizedNonEmpty(group.name, `skillGroup.${group.id}.name`);
      expect(group.items.length).toBeGreaterThanOrEqual(6);
    }
  });

  it('ensures every uiCopy entry has complete ES and EN translations', () => {
    for (const [sectionKey, section] of Object.entries(uiCopy)) {
      for (const [key, value] of Object.entries(section)) {
        expectLocalizedNonEmpty(value, `uiCopy.${sectionKey}.${key}`);
      }
    }
  });

  it('contains zero raw Markdown backticks in any rendered data copy', () => {
    const serialized = JSON.stringify({
      profile,
      flagshipProjects,
      secondaryProjects,
      experiences,
      education,
      certifications,
      skillGroups,
      uiCopy,
    });
    expect(serialized).not.toContain('`');
  });
});

describe('Contact Schema Validation', () => {
  it('accepts valid payloads and trims whitespace', () => {
    const result = contactSchema.safeParse({
      name: '  Ana Recruiter  ',
      email: '  ana@techcorp.com  ',
      company: '  TechCorp MX  ',
      message: '  Hola Bryan, nos encantó tu arquitectura en DocOps Copilot.  ',
      website: '',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({
        name: 'Ana Recruiter',
        email: 'ana@techcorp.com',
        company: 'TechCorp MX',
        message: 'Hola Bryan, nos encantó tu arquitectura en DocOps Copilot.',
        website: '',
      });
    }
  });

  it('allows omitting optional company and website fields', () => {
    const result = contactSchema.safeParse({
      name: 'Carlos',
      email: 'carlos@startup.io',
      message: 'Interested in interviewing you for a Full-Stack role.',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.company).toBe('');
      expect(result.data.website).toBe('');
    }
  });

  it('rejects invalid email, short name, short message, and non-empty honeypot', () => {
    const invalidEmail = contactSchema.safeParse({
      name: 'Recruiter',
      email: 'not-an-email',
      message: 'Valid message with enough length.',
    });
    expect(invalidEmail.success).toBe(false);

    const shortMessage = contactSchema.safeParse({
      name: 'Recruiter',
      email: 'recruiter@company.com',
      message: 'Too short',
    });
    expect(shortMessage.success).toBe(false);

    const shortName = contactSchema.safeParse({
      name: 'A',
      email: 'recruiter@company.com',
      message: 'Valid message with enough length.',
    });
    expect(shortName.success).toBe(false);

    const filledHoneypot = contactSchema.safeParse({
      name: 'Spam Bot',
      email: 'bot@spam.example',
      message: 'Buy crypto now via this automated bot message.',
      website: 'https://spam.example',
    });
    expect(filledHoneypot.success).toBe(false);
  });
});

describe('Cloudflare Pages Function: functions/api/contact.ts', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('handles OPTIONS preflight requests with 204 and CORS headers', async () => {
    const response = await onRequestOptions();
    expect(response.status).toBe(204);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe('*');
    expect(response.headers.get('Access-Control-Allow-Methods')).toContain(
      'POST'
    );
  });

  it('returns 200 silently on triggered honeypot without calling Resend', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const request = new Request('https://portfolio.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot',
        email: 'bot@spam.test',
        message: 'Automated spam payload that should never hit Resend.',
        website: 'https://malicious.example',
      }),
    });

    const response = await onRequestPost({
      request,
      env: { RESEND_API_KEY: 're_test_secret' },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('returns 400 on malformed JSON or invalid fields without calling Resend', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const badJsonReq = new Request('https://portfolio.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    const badJsonRes = await onRequestPost({
      request: badJsonReq,
      env: { RESEND_API_KEY: 're_test_secret' },
    });
    expect(badJsonRes.status).toBe(400);
    expect(await badJsonRes.json()).toMatchObject({ ok: false });

    const invalidBodyReq = new Request('https://portfolio.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'invalid',
        message: 'short',
      }),
    });
    const invalidBodyRes = await onRequestPost({
      request: invalidBodyReq,
      env: { RESEND_API_KEY: 're_test_secret' },
    });
    expect(invalidBodyRes.status).toBe(400);
    const invalidData = (await invalidBodyRes.json()) as {
      ok: boolean;
      fieldErrors?: Record<string, string[]>;
    };
    expect(invalidData.ok).toBe(false);
    expect(invalidData.fieldErrors?.email).toBeDefined();
    expect(invalidData.fieldErrors?.message).toBeDefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('returns 503 when RESEND_API_KEY is not configured', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const request = new Request('https://portfolio.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Laura Hiring',
        email: 'laura@company.com',
        company: 'Acme Tech',
        message: 'We would love to schedule a technical interview next week.',
      }),
    });

    const response = await onRequestPost({ request, env: {} });
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ ok: false });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('sends a properly formatted Resend request with Bearer token and escaped HTML on valid payload', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const request = new Request('https://portfolio.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'María <Lead>',
        email: 'maria@acme.io',
        company: 'Acme & Co "MX"',
        message: "Hola Bryan, revisamos <script>alert('xss')</script> & nos interesa platicar.",
      }),
    });

    const response = await onRequestPost({
      request,
      env: {
        RESEND_API_KEY: 're_live_12345',
        CONTACT_TO_EMAIL: 'darknessdlx@gmail.com',
        CONTACT_FROM_EMAIL: 'Portfolio <portfolio@bryanbenitez.dev>',
      },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(init?.method).toBe('POST');
    expect(init?.headers).toEqual({
      Authorization: 'Bearer re_live_12345',
      'Content-Type': 'application/json',
    });

    const sentPayload = JSON.parse(String(init?.body)) as {
      from: string;
      to: string[];
      reply_to: string;
      subject: string;
      text: string;
      html: string;
    };

    expect(sentPayload.from).toBe('Portfolio <portfolio@bryanbenitez.dev>');
    expect(sentPayload.to).toEqual(['darknessdlx@gmail.com']);
    expect(sentPayload.reply_to).toBe('maria@acme.io');
    expect(sentPayload.subject).toBe(
      '[Portfolio] María <Lead> — Acme & Co "MX"'
    );
    expect(sentPayload.html).toContain('María &lt;Lead&gt;');
    expect(sentPayload.html).toContain('Acme &amp; Co &quot;MX&quot;');
    expect(sentPayload.html).toContain(
      '&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt;'
    );
    expect(sentPayload.html).not.toContain('<script>');
  });

  it('uses default CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL when optional env vars are omitted', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_default' }), { status: 200 })
    );

    const request = new Request('https://portfolio.example/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Sofia Tech',
        email: 'sofia@team.dev',
        message: 'Checking availability for a Full-Stack Developer role.',
      }),
    });

    const response = await onRequestPost({
      request,
      env: { RESEND_API_KEY: 're_default_test' },
    });

    expect(response.status).toBe(200);
    const [, init] = fetchSpy.mock.calls[0];
    const sentPayload = JSON.parse(String(init?.body)) as {
      from: string;
      to: string[];
      subject: string;
    };
    expect(sentPayload.to).toEqual(['darknessdlx@gmail.com']);
    expect(sentPayload.from).toBe('Bryan Portfolio <onboarding@resend.dev>');
    expect(sentPayload.subject).toBe('[Portfolio] New inquiry from Sofia Tech');
  });

  it('handles Resend non-2xx responses and network errors gracefully without leaking secrets', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'Internal Resend error' }), {
        status: 500,
      })
    );

    const makeRequest = () =>
      new Request('https://portfolio.example/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Diego Manager',
          email: 'diego@company.dev',
          message: 'Would you be open to a Full-Stack Engineer interview?',
        }),
      });

    const apiErrRes = await onRequestPost({
      request: makeRequest(),
      env: { RESEND_API_KEY: 're_secret_never_leak' },
    });
    expect(apiErrRes.status).toBe(502);
    const apiErrText = await apiErrRes.text();
    expect(apiErrText).not.toContain('re_secret_never_leak');
    expect(JSON.parse(apiErrText)).toMatchObject({ ok: false });

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(
      new Error('ECONNRESET')
    );

    const netErrRes = await onRequestPost({
      request: makeRequest(),
      env: { RESEND_API_KEY: 're_secret_never_leak' },
    });
    expect(netErrRes.status).toBe(502);
    const netErrText = await netErrRes.text();
    expect(netErrText).not.toContain('re_secret_never_leak');
    expect(JSON.parse(netErrText)).toMatchObject({ ok: false });
  });
});
