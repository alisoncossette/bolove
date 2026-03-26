import { NextResponse } from 'next/server';
import { registerWidget } from '@/lib/bolo';

export async function POST() {
  try {
    const result = await registerWidget({
      slug: 'dating',
      name: 'Bolove — Simulated Dating',
      scopes: ['date:initiate', 'date:respond', 'profile:share', 'reveal:mutual'],
    });
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
