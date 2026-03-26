'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { WorldIDVerifiedBadge } from '@/components/WorldIDVerifiedBadge';
import type { BoloProfile } from '@/lib/bolo/types';

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<BoloProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const response = await fetch('/api/profiles');
      if (response.ok) {
        const data = await response.json();
        setProfiles(data.profiles || []);
      }
    } catch (err) {
      console.error('Error fetching profiles:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090d] px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-[#f0f0f0]/70">Loading verified profiles...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      <main className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Discover</h1>
            <p className="text-[#f0f0f0]/70">
              Browse verified profiles. Every person is provably real.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/matches">
              <Button variant="ghost">My Matches</Button>
            </Link>
            <Link href="/settings">
              <Button variant="ghost">Settings</Button>
            </Link>
          </div>
        </div>

        {profiles.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-lg text-[#f0f0f0]/70 mb-4">
              No profiles available yet. Be one of the first!
            </p>
            <Link href="/setup">
              <Button>Create Your Profile</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {profiles.map((profile) => (
              <Link key={profile.userId} href={`/profile/${profile.handle}`}>
                <Card hoverable className="h-full">
                  <div className="flex flex-col gap-4">
                    {/* Profile Image Placeholder */}
                    <div className="aspect-square w-full rounded-lg bg-gradient-to-br from-[#e879a0]/20 to-[#14b8a6]/20 flex items-center justify-center">
                      <div className="text-6xl">👤</div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold">@{profile.handle}</h3>
                        {profile.worldIdVerified && (
                          <div className="flex-shrink-0">
                            <WorldIDVerifiedBadge />
                          </div>
                        )}
                      </div>

                      {profile.publicBio && (
                        <p className="text-sm text-[#f0f0f0]/70 line-clamp-3 mb-3">
                          {profile.publicBio}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {profile.availableGrants.slice(0, 3).map((grant) => (
                          <span
                            key={grant}
                            className="text-xs px-2 py-1 rounded-full bg-[#e879a0]/10 text-[#e879a0] border border-[#e879a0]/20"
                          >
                            {grant.replace(':', ' ')}
                          </span>
                        ))}
                        {profile.availableGrants.length > 3 && (
                          <span className="text-xs px-2 py-1 rounded-full glass text-[#f0f0f0]/60">
                            +{profile.availableGrants.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <Button variant="primary" size="sm" className="w-full">
                      Send Bolo Request
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Card className="inline-block">
            <p className="text-sm text-[#f0f0f0]/60">
              <span className="text-[#14b8a6] font-semibold">✓</span> All profiles are World ID verified
              <br />
              <span className="text-[#e879a0] font-semibold">🔐</span> Mutual consent required to match
            </p>
          </Card>
        </div>
      </main>
    </div>
  );
}
