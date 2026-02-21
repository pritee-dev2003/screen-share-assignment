'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useScreenShare } from '@/hooks/useScreenShare';
import { Button } from '@/components/Button';
import { StatusBadge } from '@/components/StatusBadge';
import { VideoPreview } from '@/components/VideoPreview';

export default function ScreenTest() {
  const { state, error, settings, videoRef, startScreenShare, stopScreenShare, isSupported } =
    useScreenShare();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const isActive = state === 'granted';

  if (!isClient) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-semibold mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Screen Share Test</h1>
          <p className="text-gray-700 mt-2">
            Initiate screen sharing to test browser capability and view live metadata
          </p>
        </div>

        {/* Glass Card Container */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          {/* Status Section */}
          <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Status</h2>
              <StatusBadge state={state} />
            </div>
          </div>

          {/* Error Messages */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-semibold">Error:</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Not Supported Banner */}
          {!isSupported && (
            <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-700 font-semibold">⚠️ Screen Sharing Not Supported</p>
              <p className="text-yellow-600 text-sm">
                Your browser does not support the Screen Capture API. Please use a modern browser.
              </p>
            </div>
          )}

          {/* Video Preview */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h2>
            <VideoPreview videoRef={videoRef} settings={settings} isActive={isActive} />
          </div>

          {/* Metadata Display */}
          {isActive && Object.keys(settings).length > 0 && (
            <div className="mb-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Stream Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {settings.width && settings.height && (
                  <InfoItem
                    label="Resolution"
                    value={`${settings.width} × ${settings.height} pixels`}
                  />
                )}
                {settings.frameRate && (
                  <InfoItem label="Frame Rate" value={`${Math.round(settings.frameRate)} fps`} />
                )}
                {settings.displaySurface && (
                  <InfoItem label="Display Surface" value={String(settings.displaySurface)} />
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {!isActive ? (
              <Button
                variant="primary"
                onClick={startScreenShare}
                disabled={!isSupported || state === 'requesting'}
                isLoading={state === 'requesting'}
                className="flex-1"
              >
                {state === 'requesting' ? 'Opening Picker...' : 'Start Screen Share'}
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={stopScreenShare}
                className="flex-1"
              >
                Stop Screen Share
              </Button>
            )}

            {(state === 'stopped' || state === 'denied' || state === 'cancelled') && (
              <Button
                variant="primary"
                onClick={startScreenShare}
                disabled={!isSupported || state === 'requesting'}
                isLoading={state === 'requesting'}
                className="flex-1"
              >
                Retry Screen Test
              </Button>
            )}

            <Link href="/" className="flex-1">
              <Button variant="secondary" className="w-full">
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Status Messages */}
          {state === 'cancelled' && (
            <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-orange-700 font-semibold">Screen sharing was cancelled</p>
              <p className="text-orange-600 text-sm">
                You can retry by clicking the button above to open the screen picker again.
              </p>
            </div>
          )}

          {state === 'stopped' && (
            <div className="mt-6 p-4 bg-gray-100 border border-gray-300 rounded-lg">
              <p className="text-gray-700 font-semibold">Screen sharing stopped</p>
              <p className="text-gray-600 text-sm">
                The screen sharing session has ended. You can start a new session with the retry button.
              </p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">How It Works</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">1.</span>
              <span>Click "Start Screen Share" to request permission from your browser</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">2.</span>
              <span>Select the screen, window, or tab you want to share</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">3.</span>
              <span>View the live preview and stream metadata in real-time</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">4.</span>
              <span>Stop sharing anytime or click back when finished</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}

interface InfoItemProps {
  label: string;
  value: string;
}

function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div>
      <p className="text-sm font-semibold text-gray-600 uppercase">{label}</p>
      <p className="text-lg font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
