import { NextRequest, NextResponse } from 'next/server';
import type { BoloGrant } from '@/lib/bolo/types';

/**
 * GET /api/bolo/grants
 * Get all grants (given and received) for the current user
 */
export async function GET(request: NextRequest) {
  try {
    // In production:
    // 1. Get current user from session
    // 2. Query database for all grants where user is granter
    // 3. Return grants with current status

    // Mock data for demo
    const grants: BoloGrant[] = [
      {
        id: 'grant_1',
        granterId: 'current_user',
        granterHandle: 'you',
        recipientId: '1',
        recipientHandle: 'alice',
        type: 'profile:view',
        status: 'granted',
        createdAt: new Date('2024-03-20'),
        grantedAt: new Date('2024-03-20'),
      },
      {
        id: 'grant_2',
        granterId: 'current_user',
        granterHandle: 'you',
        recipientId: '1',
        recipientHandle: 'alice',
        type: 'calendar:free_busy',
        status: 'granted',
        createdAt: new Date('2024-03-20'),
        grantedAt: new Date('2024-03-20'),
      },
    ];

    return NextResponse.json({ grants });
  } catch (error) {
    console.error('Error fetching grants:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grants' },
      { status: 500 }
    );
  }
}
