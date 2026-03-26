'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { WorldIDVerifiedBadge } from '@/components/WorldIDVerifiedBadge';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      {/* Hero Section */}
      <main className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-8 text-center">
          {/* Logo */}
          <img src="/bolove-icon.png" alt="BoLove" className="w-20 h-20 object-contain" />

          <div className="flex items-center gap-3">
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">BoLove</h1>
            <WorldIDVerifiedBadge />
          </div>

          <p className="max-w-2xl text-2xl leading-relaxed text-[#f0f0f0]/90">
            Real people. Real consent. Real connection.
          </p>

          <p className="max-w-xl text-lg leading-relaxed text-[#f0f0f0]/70">
            Dating where every person is <span className="text-[#14b8a6] font-semibold">provably real</span>.
            World ID makes fake profiles cryptographically impossible. Bolos make consent explicit.
          </p>

          <div className="flex gap-4 mt-4">
            <Link href="/verify">
              <Button size="lg">Get Started with World ID</Button>
            </Link>
            <Link href="/discover">
              <Button variant="ghost" size="lg">Browse Profiles</Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <Card>
            <div className="flex flex-col gap-3">
              <div className="text-3xl">🌐</div>
              <h3 className="text-lg font-semibold text-[#e879a0]">World ID Required</h3>
              <p className="text-sm text-[#f0f0f0]/70">
                Every profile is a verified, unique human. One person, one profile. Forever.
              </p>
            </div>
          </Card>

          <Card>
            <div className="flex flex-col gap-3">
              <div className="text-3xl">🔐</div>
              <h3 className="text-lg font-semibold text-[#e879a0]">Mutual Bolo Consent</h3>
              <p className="text-sm text-[#f0f0f0]/70">
                Both people grant each other permission before anything is shared. No one-sided access.
              </p>
            </div>
          </Card>

          <Card>
            <div className="flex flex-col gap-3">
              <div className="text-3xl">🎯</div>
              <h3 className="text-lg font-semibold text-[#e879a0]">You Control Your Data</h3>
              <p className="text-sm text-[#f0f0f0]/70">
                Share what you choose. Revoke any grant instantly. No algorithmic manipulation.
              </p>
            </div>
          </Card>
        </div>

        {/* How It Works */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-10">How BoLove Works</h2>
          <div className="space-y-6">
            <Card>
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e879a0] text-white font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Verify with World ID</h4>
                  <p className="text-sm text-[#f0f0f0]/70">
                    Prove you're a unique human using Worldcoin's World ID. This step is required and cannot be bypassed.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e879a0] text-white font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Create Your Profile</h4>
                  <p className="text-sm text-[#f0f0f0]/70">
                    Add photos, bio, and choose what bolos you're willing to grant to matches.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e879a0] text-white font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Send Bolo Requests</h4>
                  <p className="text-sm text-[#f0f0f0]/70">
                    See someone interesting? Send a bolo request. Both of you must grant each other access to match.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e879a0] text-white font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Connect with Matches</h4>
                  <p className="text-sm text-[#f0f0f0]/70">
                    Once matched, share as much or as little as you want. Revoke access anytime.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center text-sm text-[#f0f0f0]/50">
          <p>
            Powered by{' '}
            <a
              href="https://worldcoin.org/world-id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#14b8a6] hover:underline"
            >
              World ID
            </a>{' '}
            and{' '}
            <a
              href="https://bolospot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e879a0] hover:underline"
            >
              Bolospot
            </a>
          </p>
          <p className="mt-2 font-semibold text-[#f0f0f0]/70">
            Consent is a bolo, not a swipe.
          </p>
        </footer>
      </main>
    </div>
  );
}
