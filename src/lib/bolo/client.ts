/**
 * Bolo Protocol Client
 *
 * Local implementation of Bolospot SDK for consent management
 */

import type { BoloGrant, BoloRequest, BoloType, MutualMatch } from './types';

export class BoloClient {
  private apiUrl: string;
  private apiKey: string;

  constructor(config: { apiUrl: string; apiKey: string }) {
    this.apiUrl = config.apiUrl;
    this.apiKey = config.apiKey;
  }

  /**
   * Request a bolo grant from another user
   */
  async requestGrant(params: {
    targetUserId: string;
    types: BoloType[];
    message?: string;
  }): Promise<BoloRequest> {
    // In production, this would make an API call to Bolospot
    const response = await fetch(`${this.apiUrl}/bolo/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Failed to request bolo grant');
    }

    return response.json();
  }

  /**
   * Grant a bolo request
   */
  async grantRequest(requestId: string): Promise<BoloGrant> {
    const response = await fetch(`${this.apiUrl}/bolo/grant/${requestId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to grant bolo request');
    }

    return response.json();
  }

  /**
   * Decline a bolo request
   */
  async declineRequest(requestId: string): Promise<void> {
    const response = await fetch(`${this.apiUrl}/bolo/decline/${requestId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to decline bolo request');
    }
  }

  /**
   * Revoke an existing grant
   */
  async revokeGrant(grantId: string): Promise<void> {
    const response = await fetch(`${this.apiUrl}/bolo/revoke/${grantId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to revoke bolo grant');
    }
  }

  /**
   * Get all active grants for the current user
   */
  async getMyGrants(): Promise<BoloGrant[]> {
    const response = await fetch(`${this.apiUrl}/bolo/grants`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch grants');
    }

    return response.json();
  }

  /**
   * Get pending bolo requests
   */
  async getPendingRequests(): Promise<BoloRequest[]> {
    const response = await fetch(`${this.apiUrl}/bolo/requests/pending`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch pending requests');
    }

    return response.json();
  }

  /**
   * Get mutual matches (both users granted each other)
   */
  async getMutualMatches(): Promise<MutualMatch[]> {
    const response = await fetch(`${this.apiUrl}/bolo/matches`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch matches');
    }

    return response.json();
  }

  /**
   * Check if user has granted specific permission types
   */
  async hasGrant(params: {
    userId: string;
    types: BoloType[];
  }): Promise<boolean> {
    const response = await fetch(
      `${this.apiUrl}/bolo/check?userId=${params.userId}&types=${params.types.join(',')}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
      }
    );

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return data.hasGrant;
  }
}

// Singleton instance
let boloClient: BoloClient | null = null;

export function getBoloClient(): BoloClient {
  if (!boloClient) {
    const apiUrl = process.env.NEXT_PUBLIC_BOLO_API_URL || process.env.BOLO_API_URL || 'https://api.bolospot.com';
    const apiKey = process.env.BOLO_API_KEY || '';

    boloClient = new BoloClient({ apiUrl, apiKey });
  }

  return boloClient;
}
