import { NextResponse } from 'next/server';
import { sendInquiryEmail, sendAcknowledgementEmail } from '@/lib/mailer';

// nodemailer needs the Node.js runtime (not edge).
export const runtime = 'nodejs';

// Receives inquiries from the contact form AND the chat widget, then emails
// them to the admin inbox over SMTP (configured via env — see .env.example).
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  const required = ['name', 'email', 'phone', 'division', 'message'];
  const missing = required.filter((k) => !data?.[k]);
  if (missing.length > 0) {
    return NextResponse.json(
      { ok: false, error: 'missing_fields', fields: missing },
      { status: 400 },
    );
  }

  const locale = data?.locale === 'ar' ? 'ar' : 'en';

  try {
    const delivered = await sendInquiryEmail(data);
    if (!delivered) {
      // SMTP not configured (e.g. local dev) — log so nothing is lost.
      console.log('[contact inquiry] (email not configured — logged only)', {
        receivedAt: new Date().toISOString(),
        ...data,
      });
    }

    // Best-effort auto-acknowledgement to the submitter. Never block the
    // response on it — the admin notification above is the critical one.
    try {
      await sendAcknowledgementEmail(data, locale);
    } catch (ackErr) {
      console.error('[contact inquiry] acknowledgement email failed:', ackErr);
    }

    return NextResponse.json({ ok: true, delivered });
  } catch (err) {
    console.error('[contact inquiry] email send failed:', err);
    return NextResponse.json(
      { ok: false, error: 'send_failed' },
      { status: 502 },
    );
  }
}
