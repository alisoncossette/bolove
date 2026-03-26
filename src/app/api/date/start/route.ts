import { NextRequest, NextResponse } from 'next/server';
import { relaySend } from '@/lib/bolo';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { targetHandle, message, metadata } = body;

    if (!targetHandle || !message) {
      return NextResponse.json(
        { error: 'targetHandle and message are required' },
        { status: 400 },
      );
    }

    const result = await relaySend({
      widgetSlug: 'dating',
      targetHandle,
      message,
      metadata,
    });

    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
