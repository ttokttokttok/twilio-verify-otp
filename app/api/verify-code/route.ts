import { NextResponse } from 'next/server';
import { getTwilioClient, getVerifyServiceSid } from '../../../lib/twilio';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = String(body?.phone ?? '').trim();
    const code = String(body?.code ?? '').trim();

    if (!phone || !code) {
      return NextResponse.json({ error: 'Phone number and code are required.' }, { status: 400 });
    }

    const client = getTwilioClient();
    const serviceSid = getVerifyServiceSid();

    const verificationCheck = await client.verify.v2.services(serviceSid).verificationChecks.create({
      to: phone,
      code,
    });

    return NextResponse.json({ status: verificationCheck.status, valid: verificationCheck.valid });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to verify code.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
