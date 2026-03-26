'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { WorldIDVerifiedBadge } from '@/components/WorldIDVerifiedBadge';
import type { BoloGrant, BoloType } from '@/lib/bolo/types';

export default function SettingsPage() {
  const [grants, setGrants] = useState<BoloGrant[]>([]);
  const [loading, setLoading] = useState(true);
  const [availableGrants, setAvailableGrants] = useState<BoloType[]>([
    'profile:view',
    'calendar:free_busy',
    'location:city',
  ]);

  useEffect(() => {
    fetchGrants();
  }, []);

  const fetchGrants = async () => {
    try {
      const response = await fetch('/api/bolo/grants');
      if (response.ok) {
        const data = await response.json();
        setGrants(data.grants || []);
      }
    } catch (err) {
      console.error('Error fetching grants:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeGrant = async (grantId: string) => {
    if (!confirm('Are you sure you want to revoke this access? This action is immediate.')) {
      return;
    }

    try {
      const response = await fetch(`/api/bolo/revoke/${grantId}`, {
        method: 'POST',
      });

      if (response.ok) {
        alert('Access revoked successfully.');
        fetchGrants(); // Refresh
      } else {
        throw new Error('Failed to revoke grant');
      }
    } catch (err) {
      console.error('Error revoking grant:', err);
      alert('Failed to revoke access. Please try again.');
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const response = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          availableGrants,
        }),
      });

      if (response.ok) {
        alert('Profile preferences updated!');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Failed to update preferences. Please try again.');
    }
  };

  const toggleAvailableGrant = (type: BoloType) => {
    if (type === 'profile:view') return; // Required

    setAvailableGrants((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const allBoloTypes: { type: BoloType; label: string }[] = [
    { type: 'profile:view', label: 'Full Profile Access' },
    { type: 'calendar:free_busy', label: 'Calendar Availability' },
    { type: 'location:city', label: 'City Location' },
    { type: 'contact:signal', label: 'Signal Handle' },
    { type: 'contact:phone', label: 'Phone Number' },
    { type: 'health:status', label: 'Health Status' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090d] px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[#f0f0f0]/70">Loading settings...</p>
        </div>
      </div>
    );
  }

  const activeGrants = grants.filter((g) => g.status === 'granted');
  const revokedGrants = grants.filter((g) => g.status === 'revoked');

  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      <main className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Settings</h1>
            <p className="text-[#f0f0f0]/70">
              Manage your bolo grants and privacy preferences
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/matches">
              <Button variant="ghost">My Matches</Button>
            </Link>
            <Link href="/discover">
              <Button variant="ghost">Discover</Button>
            </Link>
          </div>
        </div>

        {/* Verification Status */}
        <Card className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#14b8a6]/20 to-[#e879a0]/20 flex items-center justify-center">
                <div className="text-2xl">👤</div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Your Profile</h3>
                <WorldIDVerifiedBadge />
              </div>
            </div>
            <Link href="/setup">
              <Button variant="ghost" size="sm">
                Edit Profile
              </Button>
            </Link>
          </div>
        </Card>

        {/* Available Bolo Preferences */}
        <Card className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Bolo Preferences</h2>
          <p className="text-sm text-[#f0f0f0]/70 mb-4">
            Choose what you're willing to grant to mutual matches
          </p>

          <div className="space-y-3 mb-6">
            {allBoloTypes.map((bolo) => {
              const isSelected = availableGrants.includes(bolo.type);
              const isRequired = bolo.type === 'profile:view';

              return (
                <div
                  key={bolo.type}
                  onClick={() => !isRequired && toggleAvailableGrant(bolo.type)}
                  className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-[#e879a0]/10 border-[#e879a0]/30'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  } ${!isRequired ? 'cursor-pointer' : 'opacity-75'}`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={isRequired}
                    onChange={() => {}}
                    className="h-5 w-5 rounded accent-[#e879a0]"
                  />
                  <span className="flex-1">{bolo.label}</span>
                  {isRequired && <Badge variant="verified">Required</Badge>}
                </div>
              );
            })}
          </div>

          <Button onClick={handleUpdateProfile} size="md">
            Save Preferences
          </Button>
        </Card>

        {/* Active Grants */}
        <Card className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Active Grants ({activeGrants.length})</h2>
          <p className="text-sm text-[#f0f0f0]/70 mb-4">
            People you've granted access to. You can revoke access at any time.
          </p>

          {activeGrants.length === 0 ? (
            <p className="text-sm text-[#f0f0f0]/60 py-8 text-center">
              No active grants yet
            </p>
          ) : (
            <div className="space-y-3">
              {activeGrants.map((grant) => (
                <div
                  key={grant.id}
                  className="flex items-center justify-between p-4 rounded-lg glass"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">@{grant.recipientHandle}</span>
                      <Badge variant="verified">{grant.type.replace(':', ' ')}</Badge>
                    </div>
                    <p className="text-xs text-[#f0f0f0]/60">
                      Granted {new Date(grant.grantedAt || grant.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRevokeGrant(grant.id)}
                    className="!text-red-400 hover:!bg-red-400/10"
                  >
                    Revoke
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Revoked Grants History */}
        {revokedGrants.length > 0 && (
          <Card>
            <h2 className="text-xl font-semibold mb-4">Revoked Grants ({revokedGrants.length})</h2>
            <div className="space-y-3">
              {revokedGrants.map((grant) => (
                <div key={grant.id} className="flex items-center justify-between p-4 rounded-lg glass opacity-50">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">@{grant.recipientHandle}</span>
                      <Badge>{grant.type.replace(':', ' ')}</Badge>
                    </div>
                    <p className="text-xs text-[#f0f0f0]/60">
                      Revoked {new Date(grant.revokedAt || grant.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-sm text-[#f0f0f0]/50">
            All grants are instant and revocable. You always control your data.
          </p>
        </div>
      </main>
    </div>
  );
}
