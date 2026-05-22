import { NextResponse } from 'next/server';
import { getTwilioClient, getVerifyServiceSid } from '../../../lib/twilio';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = String(body?.phone ?? '').trim();
    if (!phone) {
      return NextResponse.json({ error: 'Phone number is required.' }, { status: 400 });
    }

    const client = getTwilioClient();
    const serviceSid = getVerifyServiceSid();

    const verification = await client.verify.v2.services(serviceSid).verifications.create({
      to: phone,
      channel: 'sms',
    });

    return NextResponse.json({ status: verification.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to send code.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
