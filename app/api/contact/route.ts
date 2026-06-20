import { NextResponse } from 'next/server';

// Placeholder inquiry endpoint. No real backend / email integration yet —
// it validates shape, logs to the server console, and returns success.
export async function POST(request: Request) {
  try {
    const data = await request.json();

    const required = ['name', 'email', 'phone', 'division', 'message'];
    const missing = required.filter((k) => !data?.[k]);
    if (missing.length > 0) {
      return NextResponse.json(
        { ok: false, error: 'missing_fields', fields: missing },
        { status: 400 },
      );
    }

    // In production this would send an email / push to a CRM.
    console.log('[contact inquiry]', {
      receivedAt: new Date().toISOString(),
      ...data,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'bad_request' },
      { status: 400 },
    );
  }
}
