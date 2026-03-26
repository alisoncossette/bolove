import { NextRequest, NextResponse } from 'next/server';
import type { MutualMatch } from '@/lib/bolo/types';

/**
 * GET /api/bolo/matches
 * Get all mutual matches for the current user
 */
export async function GET(request: NextRequest) {
  try {
    // In production:
    // 1. Get current user from session
    // 2. Query database for mutual matches
    // 3. Return matches with grant details

    // Mock data for demo
    const matches: MutualMatch[] = [
      {
        id: 'match_1',
        user1Id: 'current_user',
        user1Handle: 'you',
        user2Id: '1',
        user2Handle: 'alice',
        matchedAt: new Date('2024-03-20'),
        grants: [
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
        ],
      },
    ];

    return NextResponse.json({ matches });
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    );
  }
}
