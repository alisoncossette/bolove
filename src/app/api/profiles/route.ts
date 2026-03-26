import { NextRequest, NextResponse } from 'next/server';
import type { BoloProfile } from '@/lib/bolo/types';

// Mock database (in production, use a real database)
const mockProfiles: BoloProfile[] = [
  {
    userId: '1',
    handle: 'alice',
    worldIdVerified: true,
    availableGrants: ['profile:view', 'calendar:free_busy', 'location:city'],
    publicBio: 'Love hiking, coffee, and good conversations. Looking for genuine connections.',
  },
  {
    userId: '2',
    handle: 'bob',
    worldIdVerified: true,
    availableGrants: ['profile:view', 'calendar:free_busy', 'contact:signal'],
    publicBio: 'Software engineer by day, musician by night. Let\'s grab coffee!',
  },
  {
    userId: '3',
    handle: 'charlie',
    worldIdVerified: true,
    availableGrants: ['profile:view', 'location:city'],
    publicBio: 'Artist and traveler. Always up for new adventures.',
  },
];

/**
 * GET /api/profiles
 * Get all profiles or a specific profile by handle
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const handle = searchParams.get('handle');

    if (handle) {
      // Get specific profile
      const profile = mockProfiles.find((p) => p.handle === handle);

      if (!profile) {
        return NextResponse.json(
          { error: 'Profile not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ profile });
    }

    // Get all profiles
    return NextResponse.json({ profiles: mockProfiles });
  } catch (error) {
    console.error('Error fetching profiles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch profiles' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/profiles
 * Create a new profile
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { handle, bio, availableGrants } = body;

    if (!handle || !availableGrants) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In production, validate World ID verification and create profile in database
    const newProfile: BoloProfile = {
      userId: String(mockProfiles.length + 1),
      handle,
      worldIdVerified: true,
      availableGrants,
      publicBio: bio || '',
    };

    mockProfiles.push(newProfile);

    return NextResponse.json({ profile: newProfile, success: true });
  } catch (error) {
    console.error('Error creating profile:', error);
    return NextResponse.json(
      { error: 'Failed to create profile' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/profiles
 * Update profile preferences
 */
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { availableGrants } = body;

    // In production, get user ID from session and update in database

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
