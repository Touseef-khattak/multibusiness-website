import nodemailer, { type Transporter } from 'nodemailer';
import { whatsappLink } from './config';

// SMTP transport, configured entirely via environment variables so no
// credentials live in the repo. See .env.example for the required keys.
let cached: Transporter | null = null;

export function getTransporter(): Transporter | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  // Without host/user/pass we can't send — caller falls back to logging.
  if (!host || !user || !pass) return null;
  if (cached) return cached;

  const port = Number(process.env.SMTP_PORT) || 587;
  const secure =
    process.env.SMTP_SECURE != null
      ? process.env.SMTP_SECURE === 'true'
      : port === 465; // 465 = implicit TLS, 587 = STARTTLS

  cached = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
  return cached;
}

export interface InquiryData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  division?: string;
  message?: string;
  source?: string;
}

const DIVISION_LABELS: Record<string, string> = {
  medical: 'Healthcare Solutions',
  perfumes: 'Perfume & Cosmetic Development',
  construction: 'Construction, Design & Waterproofing',
  unsure: 'Not sure yet',
};

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Sends the inquiry to the admin inbox.
 * Returns true if an email was dispatched, false if SMTP is not configured
 * (so the caller can log instead). Throws if a configured send fails.
 */
export async function sendInquiryEmail(data: InquiryData): Promise<boolean> {
  const transporter = getTransporter();
  const to = process.env.MAIL_TO;
  if (!transporter || !to) return false;

  const from = process.env.MAIL_FROM || `Website Inquiries <${process.env.SMTP_USER}>`;
  const source = data.source === 'chat-widget' ? 'Chat widget' : 'Contact form';
  const division = data.division
    ? DIVISION_LABELS[data.division] ?? data.division
    : '—';
  const validReply =
    !!data.email && data.email.includes('@') && data.email !== 'chat@widget.local';

  const rows: [string, string][] = [
    ['Source', source],
    ['Name', data.name || '—'],
    ['Email', data.email || '—'],
    ['Phone', data.phone || '—'],
    ['Company', data.company || '—'],
    ['Division', division],
  ];

  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\nMessage:\n${data.message || '—'}`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#0b1124">
      <div style="background:#060a18;padding:20px 24px;border-radius:10px 10px 0 0">
        <h2 style="margin:0;color:#dfbb5e;font-size:18px">New website inquiry</h2>
        <p style="margin:4px 0 0;color:#c7ccd8;font-size:13px">${esc(source)} · Khalid Attallah Al Osaimi Est.</p>
      </div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-top:none">
        ${rows
          .map(
            ([k, v]) => `
          <tr>
            <td style="padding:10px 14px;background:#f8f9fb;font-weight:bold;width:120px;border-bottom:1px solid #eee">${esc(k)}</td>
            <td style="padding:10px 14px;border-bottom:1px solid #eee">${esc(v)}</td>
          </tr>`,
          )
          .join('')}
        <tr>
          <td style="padding:10px 14px;background:#f8f9fb;font-weight:bold;vertical-align:top">Message</td>
          <td style="padding:10px 14px;white-space:pre-wrap">${esc(data.message || '—')}</td>
        </tr>
      </table>
    </div>`;

  await transporter.sendMail({
    from,
    to,
    replyTo: validReply ? data.email : undefined,
    subject: `New inquiry — ${source} — ${data.name || 'Website visitor'}`,
    text,
    html,
  });

  return true;
}

function isValidRecipient(email?: string): email is string {
  return (
    !!email &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    email !== 'chat@widget.local'
  );
}

// Localized auto-reply copy for the person who submitted the form.
const ACK = {
  en: {
    dir: 'ltr',
    subject: 'Thank you for contacting Khalid Attallah Al Osaimi Est.',
    hi: (n: string) => `Dear ${n},`,
    body: "Thank you for reaching out to Khalid Attallah Al Osaimi Est. We've received your message and our team will get back to you within 24 hours.",
    urgent: 'If your matter is urgent, you can reach us directly on WhatsApp.',
    cta: 'Chat on WhatsApp',
    signoff: 'Warm regards,',
    company: 'Khalid Attallah Al Osaimi Est.',
    fallbackName: 'there',
  },
  ar: {
    dir: 'rtl',
    subject: 'شكراً لتواصلك مع مؤسسة خالد عطاالله العصيمي',
    hi: (n: string) => `عزيزنا ${n}،`,
    body: 'شكراً لتواصلك مع مؤسسة خالد عطاالله العصيمي. لقد استلمنا رسالتك، وسيتواصل معك فريقنا خلال 24 ساعة.',
    urgent: 'إذا كان طلبك عاجلاً، يمكنك التواصل معنا مباشرة عبر واتساب.',
    cta: 'تحدّث عبر واتساب',
    signoff: 'مع خالص التحية،',
    company: 'مؤسسة خالد عطاالله العصيمي',
    fallbackName: 'عميلنا العزيز',
  },
} as const;

/**
 * Best-effort auto-acknowledgement to the person who submitted the form.
 * Returns false if SMTP isn't configured or no valid recipient email exists.
 */
export async function sendAcknowledgementEmail(
  data: InquiryData,
  locale?: string,
): Promise<boolean> {
  const transporter = getTransporter();
  if (!transporter || !isValidRecipient(data.email)) return false;

  const L = locale === 'ar' ? ACK.ar : ACK.en;
  const from = process.env.MAIL_FROM || `Khalid Attallah Al Osaimi Est. <${process.env.SMTP_USER}>`;
  const name = data.name && data.name !== 'Chat visitor' ? data.name : L.fallbackName;
  const wa = whatsappLink();

  const text = `${L.hi(name)}\n\n${L.body}\n\n${L.urgent}\n${wa}\n\n${L.signoff}\n${L.company}`;

  const html = `
    <div dir="${L.dir}" style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;background:#060a18;border-radius:12px;overflow:hidden">
      <div style="padding:28px 28px 8px;text-align:center">
        <h1 style="margin:0;color:#dfbb5e;font-size:20px">${esc(L.company)}</h1>
      </div>
      <div style="padding:8px 28px 28px;color:#c7ccd8;font-size:15px;line-height:1.7">
        <p style="margin:16px 0 12px;color:#f5f6fa">${esc(L.hi(name))}</p>
        <p style="margin:0 0 18px">${esc(L.body)}</p>
        <p style="margin:0 0 14px">${esc(L.urgent)}</p>
        <p style="margin:0 0 22px">
          <a href="${wa}" style="display:inline-block;background:#dfbb5e;color:#060a18;text-decoration:none;font-weight:bold;padding:11px 22px;border-radius:999px;font-size:14px">${esc(L.cta)}</a>
        </p>
        <p style="margin:24px 0 0;color:#8b93a6">${esc(L.signoff)}<br><span style="color:#dfbb5e">${esc(L.company)}</span></p>
      </div>
    </div>`;

  await transporter.sendMail({
    from,
    to: data.email,
    replyTo: process.env.MAIL_TO || undefined,
    subject: L.subject,
    text,
    html,
  });

  return true;
}
