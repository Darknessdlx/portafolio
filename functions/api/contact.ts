import { contactSchema } from '../../src/lib/contact-schema';

export interface ContactEnv {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export interface ContactFunctionContext {
  request: Request;
  env: ContactEnv;
  params?: Record<string, string | string[]>;
  waitUntil?: (promise: Promise<unknown>) => void;
  next?: () => Promise<Response>;
  data?: Record<string, unknown>;
}

const DEFAULT_TO_EMAIL = 'darknessdlx@gmail.com';
const DEFAULT_FROM_EMAIL = 'Bryan Portfolio <onboarding@resend.dev>';
const RESEND_API_URL = 'https://api.resend.com/emails';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS_HEADERS,
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function onRequestPost(
  context: ContactFunctionContext
): Promise<Response> {
  let rawBody: unknown;
  try {
    rawBody = await context.request.json();
  } catch {
    return jsonResponse(
      { ok: false, error: 'Invalid JSON request body.' },
      400
    );
  }

  if (
    rawBody &&
    typeof rawBody === 'object' &&
    'website' in rawBody &&
    typeof (rawBody as { website?: unknown }).website === 'string' &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    // Honeypot triggered: silently accept without invoking Resend
    return jsonResponse({ ok: true }, 200);
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return jsonResponse(
      {
        ok: false,
        error: 'Please check the form fields and try again.',
        fieldErrors,
      },
      400
    );
  }

  const apiKey = context.env?.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Email delivery is not configured yet. Please reach out directly via email.',
      },
      503
    );
  }

  const { name, email, company, message } = parsed.data;
  const toEmail = context.env?.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail =
    context.env?.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const subject = company
    ? `[Portfolio] ${name} — ${company}`
    : `[Portfolio] New inquiry from ${name}`;

  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    '',
    'Message:',
    message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const htmlBody = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0a0a0d; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New portfolio contact inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; color: #52525b; width: 96px;">Name</td>
          <td style="padding: 6px 0; font-weight: 600;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #52525b;">Email</td>
          <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #4f46e5;">${escapeHtml(email)}</a></td>
        </tr>
        ${
          company
            ? `<tr>
          <td style="padding: 6px 0; color: #52525b;">Company</td>
          <td style="padding: 6px 0;">${escapeHtml(company)}</td>
        </tr>`
            : ''
        }
      </table>
      <div style="padding: 16px; background: #f4f4f6; border-radius: 8px; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  try {
    const resendResponse = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Unable to deliver your message right now. Please try again shortly.',
        },
        502
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        error:
          'Unable to reach the email service right now. Please try again shortly.',
      },
      502
    );
  }
}
