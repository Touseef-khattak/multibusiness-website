// ⚠️ TEMPORARY DEBUG ENDPOINT — DELETE THIS FILE (app/api/debug-smtp) AFTER TESTING.
//
// GET /api/debug-smtp
//   • Logs the full SMTP env (INCLUDING the raw password) to the server console.
//     On Vercel these appear under Project → (deployment) → Logs / Runtime Logs,
//     which only project members can see — the password is NOT sent to the browser.
//   • Runs an SMTP connection+auth check (transporter.verify()) and reports the
//     exact error (e.g. the "535 SmtpClientAuthentication is disabled" message).
//   • Returns a JSON summary with the password MASKED so the public URL can't leak it.
//
// To remove after debugging: delete the folder app/api/debug-smtp — nothing else
// references it.

import { NextResponse } from 'next/server';
import { getTransporter } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function mask(v: string | undefined): string {
  if (v == null) return '(unset)';
  if (v === '') return '(empty string)';
  if (v.length <= 4) return `${'*'.repeat(v.length)} (len ${v.length})`;
  return `${v.slice(0, 2)}${'*'.repeat(v.length - 4)}${v.slice(-2)} (len ${v.length})`;
}

export async function GET() {
  const env = {
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_SECURE: process.env.SMTP_SECURE,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    MAIL_FROM: process.env.MAIL_FROM,
    MAIL_TO: process.env.MAIL_TO,
  };

  // ---- FULL values (incl. password) → server/Vercel logs only ----
  // JSON.stringify keeps the surrounding quotes so trailing spaces / hidden
  // characters in the password are visible.
  console.log('====== [debug-smtp] SMTP env (FULL, incl. password) ======');
  console.log(JSON.stringify(env, null, 2));
  console.log(`[debug-smtp] SMTP_PASS length: ${env.SMTP_PASS?.length ?? 'unset'}`);
  console.log('[debug-smtp] All defined env var names:', Object.keys(process.env).sort().join(', '));
  console.log('==========================================================');

  // ---- SMTP connection + auth check ----
  let smtpVerify: { ok: boolean; error?: string; code?: string } = {
    ok: false,
    error: 'not attempted',
  };
  try {
    const transporter = getTransporter();
    if (!transporter) {
      smtpVerify = { ok: false, error: 'SMTP not configured (missing host/user/pass)' };
    } else {
      await transporter.verify();
      smtpVerify = { ok: true };
    }
  } catch (err: unknown) {
    const e = err as { message?: string; code?: string };
    smtpVerify = { ok: false, error: e?.message ?? String(err), code: e?.code };
    console.error('[debug-smtp] transporter.verify() failed:', err);
  }

  // ---- HTTP response: password MASKED (full value is in the logs) ----
  return NextResponse.json({
    note: 'TEMPORARY debug endpoint. Delete app/api/debug-smtp after testing. The FULL password is printed in the server/Vercel logs, not here.',
    env: {
      SMTP_HOST: env.SMTP_HOST ?? '(unset)',
      SMTP_PORT: env.SMTP_PORT ?? '(unset)',
      SMTP_SECURE: env.SMTP_SECURE ?? '(unset)',
      SMTP_USER: env.SMTP_USER ?? '(unset)',
      SMTP_PASS: mask(env.SMTP_PASS),
      MAIL_FROM: env.MAIL_FROM ?? '(unset)',
      MAIL_TO: env.MAIL_TO ?? '(unset)',
    },
    smtpVerify,
    checkedAt: new Date().toISOString(),
  });
}
