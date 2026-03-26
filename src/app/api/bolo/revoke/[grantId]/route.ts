import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/bolo/revoke/[grantId]
 * Revoke a previously granted bolo
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ grantId: string }> }
) {
  try {
    const { grantId } = await params;

    // In production:
    // 1. Get current user from session
    // 2. Validate grant exists and user is the granter
    // 3. Mark grant as revoked in database
    // 4. Send notification to recipient
    // 5. Immediately revoke access to data

    return NextResponse.json({
      success: true,
      message: 'Grant revoked successfully',
    });
  } catch (error) {
    console.error('Error revoking grant:', error);
    return NextResponse.json(
      { error: 'Failed to revoke grant' },
      { status: 500 }
    );
  }
}
