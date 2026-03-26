import { NextRequest, NextResponse } from 'next/server';
import type { BoloRequest } from '@/lib/bolo/types';

/**
 * GET /api/bolo/requests/pending
 * Get all pending bolo requests for the current user
 */
export async function GET(request: NextRequest) {
  try {
    // In production:
    // 1. Get current user from session
    // 2. Query database for pending requests
    // 3. Return requests

    // Mock data for demo
    const requests: BoloRequest[] = [
      {
        id: 'req_1',
        requesterId: '2',
        requesterHandle: 'bob',
        targetId: 'current_user',
        targetHandle: 'you',
        types: ['profile:view', 'calendar:free_busy'],
        message: 'Hey! Would love to connect.',
        createdAt: new Date('2024-03-24'),
      },
    ];

    return NextResponse.json({ requests });
  } catch (error) {
    console.error('Error fetching pending requests:', error);
    return NextResponse.json(
      { error: 'Failed to fetch requests' },
      { status: 500 }
    );
  }
}
