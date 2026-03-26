'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { WorldIDVerifiedBadge } from '@/components/WorldIDVerifiedBadge';
import type { BoloType } from '@/lib/bolo/types';

export default function SetupPage() {
  const router = useRouter();
  const [handle, setHandle] = useState('');
  const [bio, setBio] = useState('');
  const [selectedBolos, setSelectedBolos] = useState<BoloType[]>(['profile:view']);
  const [saving, setSaving] = useState(false);

  const availableBolos: { type: BoloType; label: string; description: string }[] = [
    {
      type: 'profile:view',
      label: 'Full Profile Access',
      description: 'Photos and complete bio (required)',
    },
    {
      type: 'calendar:free_busy',
      label: 'Calendar Availability',
      description: 'Share availability for scheduling dates',
    },
    {
      type: 'location:city',
      label: 'City Location',
      description: 'Share your general location (city only)',
    },
    {
      type: 'contact:signal',
      label: 'Signal Handle',
      description: 'Share your Signal username',
    },
    {
      type: 'contact:phone',
      label: 'Phone Number',
      description: 'Share your phone number',
    },
    {
      type: 'health:status',
      label: 'Health Status',
      description: 'Share health/STI test results (high-trust)',
    },
  ];

  const toggleBolo = (type: BoloType) => {
    if (type === 'profile:view') return; // Required, can't deselect

    setSelectedBolos((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          handle,
          bio,
          availableGrants: selectedBolos,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create profile');
      }

      router.push('/discover');
    } catch (err) {
      console.error('Error creating profile:', err);
      alert('Failed to create profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      <main className="mx-auto max-w-2xl">
        <div className="flex flex-col gap-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <h1 className="text-4xl font-bold">Create Your Profile</h1>
              <WorldIDVerifiedBadge />
            </div>
            <p className="text-[#f0f0f0]/70">
              Set up your verified dating profile and choose what to share
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <div className="space-y-4">
                <div>
                  <label htmlFor="handle" className="block text-sm font-medium mb-2">
                    Username
                  </label>
                  <input
                    id="handle"
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="your_handle"
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[#f0f0f0] placeholder-[#f0f0f0]/40 outline-none focus:border-[#e879a0] focus:ring-1 focus:ring-[#e879a0]"
                  />
                </div>

                <div>
                  <label htmlFor="bio" className="block text-sm font-medium mb-2">
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell people about yourself..."
                    rows={4}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[#f0f0f0] placeholder-[#f0f0f0]/40 outline-none focus:border-[#e879a0] focus:ring-1 focus:ring-[#e879a0] resize-none"
                  />
                </div>
              </div>
            </Card>

            <Card>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Bolo Permissions</h3>
                  <p className="text-sm text-[#f0f0f0]/60 mb-4">
                    Choose what you're willing to share with mutual matches. You can change this anytime.
                  </p>
                </div>

                <div className="space-y-3">
                  {availableBolos.map((bolo) => {
                    const isSelected = selectedBolos.includes(bolo.type);
                    const isRequired = bolo.type === 'profile:view';

                    return (
                      <div
                        key={bolo.type}
                        onClick={() => !isRequired && toggleBolo(bolo.type)}
                        className={`flex items-start gap-3 p-4 rounded-lg border transition-all ${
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
                          className="mt-1 h-5 w-5 rounded accent-[#e879a0]"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{bolo.label}</span>
                            {isRequired && (
                              <span className="text-xs text-[#14b8a6] font-medium">Required</span>
                            )}
                          </div>
                          <p className="text-sm text-[#f0f0f0]/60 mt-1">{bolo.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Button type="submit" disabled={saving || !handle} size="lg" className="w-full">
              {saving ? 'Creating Profile...' : 'Create Profile & Start Exploring'}
            </Button>
          </form>

          <p className="text-center text-sm text-[#f0f0f0]/50">
            Remember: Consent is a bolo, not a swipe.
          </p>
        </div>
      </main>
    </div>
  );
}
