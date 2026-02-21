'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/Button';

export default function Home() {
  const [isSupported, setIsSupported] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Check if browser supports screen sharing
    const supported = !!navigator.mediaDevices?.getDisplayMedia;
    setIsSupported(supported);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Glass Card Container */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12 border border-white/20">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Screen Share Test App
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              This application tests your browser's screen sharing capability. It allows you to share your
              screen and displays real-time information about the shared content including resolution, frame
              rate, and display type.
            </p>
          </div>

          {/* Warning Banner */}
          {isClient && !isSupported && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-semibold flex items-center gap-2">
                <span className="text-xl">⚠️</span>
                Your browser does not support screen sharing.
              </p>
              <p className="text-red-600 text-sm mt-2">
                Please use a modern browser like Chrome, Firefox, Edge, or Safari to use this feature.
              </p>
            </div>
          )}

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <FeatureCard
              icon="📹"
              title="Live Preview"
              description="See your shared screen in real-time"
            />
            <FeatureCard
              icon="📊"
              title="Stream Metadata"
              description="View resolution, frame rate, and display info"
            />
            <FeatureCard
              icon="🔧"
              title="Native Browser APIs"
              description="Uses standard web APIs for screen capture"
            />
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/screen-test" className="flex-1 sm:flex-none">
              <Button
                variant="primary"
                disabled={!isSupported}
                className="w-full"
              >
                Start Screen Test
              </Button>
            </Link>
          </div>

          {/* Footer Note */}
          <p className="text-center text-gray-600 text-sm mt-8">
            This is a test application that demonstrates browser screen sharing capabilities.
          </p>
        </div>
      </div>
    </main>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-700 text-sm">{description}</p>
    </div>
  );
}
