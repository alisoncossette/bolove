'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { WorldIDVerifiedBadge } from '@/components/WorldIDVerifiedBadge';
import type { BoloProfile, BoloType } from '@/lib/bolo/types';

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const handle = params.handle as string;

  const [profile, setProfile] = useState<BoloProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [selectedBolos, setSelectedBolos] = useState<BoloType[]>(['profile:view']);

  useEffect(() => {
    fetchProfile();
  }, [handle]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/profiles?handle=${handle}`);
      if (response.ok) {
        const data = await response.json();
        setProfile(data.profile);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async () => {
    if (!profile) return;

    setRequesting(true);
    try {
      const response = await fetch('/api/bolo/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUserId: profile.userId,
          types: selectedBolos,
          message: 'I\'d like to connect with you!',
        }),
      });

      if (response.ok) {
        alert('Bolo request sent! You\'ll be notified if they accept.');
        router.push('/matches');
      } else {
        throw new Error('Failed to send request');
      }
    } catch (err) {
      console.error('Error sending request:', err);
      alert('Failed to send bolo request. Please try again.');
    } finally {
      setRequesting(false);
    }
  };

  const toggleBolo = (type: BoloType) => {
    if (type === 'profile:view') return; // Required

    setSelectedBolos((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090d] px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[#f0f0f0]/70">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#08090d] px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <Card className="text-center py-12">
            <p className="text-lg text-[#f0f0f0]/70 mb-4">Profile not found</p>
            <Link href="/discover">
              <Button>Back to Discover</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      <main className="mx-auto max-w-4xl">
        <div className="mb-6">
          <Link href="/discover" className="text-[#e879a0] hover:underline">
            ← Back to Discover
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="flex items-start gap-6">
                {/* Profile Image Placeholder */}
                <div className="flex-shrink-0 w-32 h-32 rounded-xl bg-gradient-to-br from-[#e879a0]/20 to-[#14b8a6]/20 flex items-center justify-center">
                  <div className="text-5xl">👤</div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold">@{profile.handle}</h1>
                    {profile.worldIdVerified && <WorldIDVerifiedBadge />}
                  </div>

                  {profile.publicBio && (
                    <p className="text-[#f0f0f0]/80 leading-relaxed">{profile.publicBio}</p>
                  )}
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Available Permissions</h3>
              <div className="space-y-2">
                {profile.availableGrants.map((grant) => (
                  <div
                    key={grant}
                    className="flex items-center gap-2 text-sm py-2 px-3 rounded-lg glass"
                  >
                    <span className="text-[#14b8a6]">✓</span>
                    <span className="capitalize">{grant.replace(':', ' → ')}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#f0f0f0]/50 mt-4">
                These permissions will only be granted after mutual consent
              </p>
            </Card>
          </div>

          {/* Bolo Request Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <h3 className="text-lg font-semibold mb-4">Send Bolo Request</h3>
              <p className="text-sm text-[#f0f0f0]/70 mb-4">
                Select what you'd like to request access to. They'll need to grant you permission.
              </p>

              <div className="space-y-3 mb-6">
                {profile.availableGrants.map((type) => {
                  const isSelected = selectedBolos.includes(type);
                  const isRequired = type === 'profile:view';

                  return (
                    <div
                      key={type}
                      onClick={() => !isRequired && toggleBolo(type)}
                      className={`flex items-center gap-2 p-3 rounded-lg border transition-all text-sm ${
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
                        className="h-4 w-4 rounded accent-[#e879a0]"
                      />
                      <span className="capitalize">{type.replace(':', ' ')}</span>
                      {isRequired && <span className="text-xs text-[#14b8a6]">Required</span>}
                    </div>
                  );
                })}
              </div>

              <Button
                onClick={handleSendRequest}
                disabled={requesting || selectedBolos.length === 0}
                size="lg"
                className="w-full"
              >
                {requesting ? 'Sending...' : 'Send Bolo Request'}
              </Button>

              <p className="text-xs text-center text-[#f0f0f0]/50 mt-4">
                Consent is mutual. Both of you must grant each other access.
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
