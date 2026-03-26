import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/bolo/grant/[requestId]
 * Grant a bolo request
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ requestId: string }> }
) {
  try {
    const { requestId } = await params;

    // In production:
    // 1. Get current user from session
    // 2. Validate request exists and is for current user
    // 3. Create grant in database
    // 4. Check if mutual match (both granted)
    // 5. Send notification

    return NextResponse.json({
      success: true,
      message: 'Bolo granted successfully',
    });
  } catch (error) {
    console.error('Error granting bolo:', error);
    return NextResponse.json(
      { error: 'Failed to grant bolo' },
      { status: 500 }
    );
  }
}
