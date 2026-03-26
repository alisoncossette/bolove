import { NextResponse } from 'next/server';
import { relayInbox } from '@/lib/bolo';

export async function GET() {
  try {
    const result = await relayInbox({ widgetSlug: 'dating' });
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
