/**
 * Bolo Protocol Types for BoLove
 *
 * Consent-based permission grants for dating
 */

export type BoloType =
  | 'profile:view'
  | 'calendar:free_busy'
  | 'location:city'
  | 'contact:signal'
  | 'contact:phone'
  | 'health:status';

export type BoloStatus = 'pending' | 'granted' | 'revoked' | 'declined';

export interface BoloGrant {
  id: string;
  granterId: string;
  granterHandle: string;
  recipientId: string;
  recipientHandle: string;
  type: BoloType;
  status: BoloStatus;
  createdAt: Date;
  grantedAt?: Date;
  revokedAt?: Date;
  expiresAt?: Date;
}

export interface BoloRequest {
  id: string;
  requesterId: string;
  requesterHandle: string;
  targetId: string;
  targetHandle: string;
  types: BoloType[];
  message?: string;
  createdAt: Date;
}

export interface MutualMatch {
  id: string;
  user1Id: string;
  user1Handle: string;
  user2Id: string;
  user2Handle: string;
  matchedAt: Date;
  grants: BoloGrant[];
}

export interface BoloProfile {
  userId: string;
  handle: string;
  worldIdVerified: boolean;
  availableGrants: BoloType[];
  publicBio?: string;
}
