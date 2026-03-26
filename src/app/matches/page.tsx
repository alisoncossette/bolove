'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { MutualMatch, BoloRequest } from '@/lib/bolo/types';

export default function MatchesPage() {
  const [matches, setMatches] = useState<MutualMatch[]>([]);
  const [pendingRequests, setPendingRequests] = useState<BoloRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'matches' | 'pending'>('matches');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matchesRes, requestsRes] = await Promise.all([
        fetch('/api/bolo/matches'),
        fetch('/api/bolo/requests/pending'),
      ]);

      if (matchesRes.ok) {
        const data = await matchesRes.json();
        setMatches(data.matches || []);
      }

      if (requestsRes.ok) {
        const data = await requestsRes.json();
        setPendingRequests(data.requests || []);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGrantRequest = async (requestId: string) => {
    try {
      const response = await fetch(`/api/bolo/grant/${requestId}`, {
        method: 'POST',
      });

      if (response.ok) {
        alert('Bolo granted! You now have a mutual match.');
        fetchData(); // Refresh
      }
    } catch (err) {
      console.error('Error granting request:', err);
      alert('Failed to grant bolo. Please try again.');
    }
  };

  const handleDeclineRequest = async (requestId: string) => {
    try {
      const response = await fetch(`/api/bolo/decline/${requestId}`, {
        method: 'POST',
      });

      if (response.ok) {
        alert('Request declined.');
        fetchData(); // Refresh
      }
    } catch (err) {
      console.error('Error declining request:', err);
      alert('Failed to decline request. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090d] px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[#f0f0f0]/70">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      <main className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Matches</h1>
            <p className="text-[#f0f0f0]/70">
              Mutual bolo grants and pending requests
            </p>
          </div>
          <Link href="/discover">
            <Button variant="ghost">Browse Profiles</Button>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'matches'
                ? 'bg-[#e879a0] text-white'
                : 'glass text-[#f0f0f0]/70 hover:text-[#f0f0f0]'
            }`}
          >
            Matches ({matches.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'pending'
                ? 'bg-[#e879a0] text-white'
                : 'glass text-[#f0f0f0]/70 hover:text-[#f0f0f0]'
            }`}
          >
            Pending ({pendingRequests.length})
          </button>
        </div>

        {/* Matches Tab */}
        {activeTab === 'matches' && (
          <div className="space-y-4">
            {matches.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-lg text-[#f0f0f0]/70 mb-4">
                  No mutual matches yet. Keep exploring!
                </p>
                <Link href="/discover">
                  <Button>Discover Profiles</Button>
                </Link>
              </Card>
            ) : (
              matches.map((match) => {
                // Determine the other user's info
                const otherUser = {
                  id: match.user2Id,
                  handle: match.user2Handle,
                };

                return (
                  <Card key={match.id}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e879a0]/20 to-[#14b8a6]/20 flex items-center justify-center">
                          <div className="text-2xl">👤</div>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">@{otherUser.handle}</h3>
                          <p className="text-sm text-[#f0f0f0]/60">
                            Matched {new Date(match.matchedAt).toLocaleDateString()}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {match.grants.map((grant) => (
                              <Badge key={grant.id} variant="verified">
                                {grant.type.replace(':', ' ')}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/profile/${otherUser.handle}`}>
                          <Button variant="ghost" size="sm">
                            View Profile
                          </Button>
                        </Link>
                        <Link href="/settings">
                          <Button variant="secondary" size="sm">
                            Manage Access
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        )}

        {/* Pending Tab */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingRequests.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-lg text-[#f0f0f0]/70">No pending requests</p>
              </Card>
            ) : (
              pendingRequests.map((request) => (
                <Card key={request.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e879a0]/20 to-[#14b8a6]/20 flex items-center justify-center">
                        <div className="text-2xl">👤</div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">@{request.requesterHandle}</h3>
                        <p className="text-sm text-[#f0f0f0]/60">
                          Sent {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                        {request.message && (
                          <p className="text-sm text-[#f0f0f0]/80 mt-1 italic">"{request.message}"</p>
                        )}
                        <div className="flex flex-wrap gap-2 mt-2">
                          {request.types.map((type) => (
                            <Badge key={type} variant="pending">
                              {type.replace(':', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleGrantRequest(request.id)}
                      >
                        Grant Access
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeclineRequest(request.id)}
                      >
                        Decline
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
