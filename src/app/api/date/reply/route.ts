import { NextRequest, NextResponse } from 'next/server';
import { relayReply } from '@/lib/bolo';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { relayId, message, metadata } = body;

    if (!relayId || !message) {
      return NextResponse.json(
        { error: 'relayId and message are required' },
        { status: 400 },
      );
    }

    const result = await relayReply({ relayId, message, metadata });
    return NextResponse.json(result);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
