'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function VerifyPage() {
  const router = useRouter();
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async () => {
    setVerifying(true);
    setError(null);

    try {
      // In a real implementation, this would use MiniKit to trigger World ID verification
      // For now, we'll simulate the verification flow

      // Example MiniKit flow:
      // const { verifyMessage } = await import('@worldcoin/minikit-js');
      // const result = await verifyMessage({
      //   action: process.env.NEXT_PUBLIC_WORLD_ACTION || 'verify-human',
      //   signal: userId,
      // });

      // Simulate API call to backend
      const response = await fetch('/api/worldid/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // In production, include World ID proof
          proof: 'simulated_proof',
          merkle_root: 'simulated_root',
          nullifier_hash: 'simulated_nullifier',
        }),
      });

      if (!response.ok) {
        throw new Error('Verification failed');
      }

      const data = await response.json();

      if (data.verified) {
        // Redirect to profile setup
        router.push('/setup');
      } else {
        setError('Verification failed. Please try again.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during verification');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090d] px-6 py-12">
      <main className="mx-auto max-w-2xl">
        <div className="flex flex-col items-center gap-8 text-center">
          <h1 className="text-4xl font-bold">Verify Your Identity</h1>

          <p className="max-w-xl text-lg text-[#f0f0f0]/70">
            BoLove requires World ID verification to ensure every profile is a unique, real human.
            This prevents fake accounts and catfishing.
          </p>

          <Card className="w-full max-w-md">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#14b8a6]/20">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#14b8a6" strokeWidth="2" />
                    <path
                      d="M8 12L11 15L16 9"
                      stroke="#14b8a6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold">World ID Verification</h3>
                  <p className="text-sm text-[#f0f0f0]/60">Proof of personhood</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-left text-[#f0f0f0]/70">
                <div className="flex items-start gap-2">
                  <span className="text-[#14b8a6]">✓</span>
                  <span>One person, one profile forever</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#14b8a6]">✓</span>
                  <span>Privacy-preserving: no personal data shared</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#14b8a6]">✓</span>
                  <span>Cryptographic proof you're a unique human</span>
                </div>
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}

              <Button
                onClick={handleVerify}
                disabled={verifying}
                size="lg"
                className="w-full"
              >
                {verifying ? 'Verifying...' : 'Verify with World ID'}
              </Button>

              <p className="text-xs text-[#f0f0f0]/50">
                Don't have World ID?{' '}
                <a
                  href="https://worldcoin.org/download"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#14b8a6] hover:underline"
                >
                  Download World App
                </a>
              </p>
            </div>
          </Card>

          <div className="mt-8 p-4 glass-card max-w-md">
            <p className="text-sm text-[#f0f0f0]/60">
              <span className="font-semibold text-[#e879a0]">Why World ID?</span>
              <br />
              World ID uses iris biometrics to prove you're a unique human without revealing who you are.
              This makes it impossible to create multiple accounts or fake profiles.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
