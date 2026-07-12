import { NextResponse } from 'next/server';

/**
 * Lead-endpoint (stub). Logt de lead en geeft success terug.
 * Phase 2: koppelen aan CRM / e-mail / WhatsApp-notificatie zodat de
 * 15-minuten-terugbelbelofte (blueprint §7) ook operationeel waar is.
 */
export async function POST(request) {
  let payload = {};
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid-json' }, { status: 400 });
  }

  console.log('[LEAD]', new Date().toISOString(), JSON.stringify(payload));

  return NextResponse.json({ ok: true });
}
