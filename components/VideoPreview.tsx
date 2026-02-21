import { RefObject } from 'react';
import { ScreenShareSettings } from '@/hooks/useScreenShare';

interface VideoPreviewProps {
  videoRef: RefObject<HTMLVideoElement>;
  settings: ScreenShareSettings;
  isActive: boolean;
}

export const VideoPreview = ({ videoRef, settings, isActive }: VideoPreviewProps) => {
  return (
    <div className="space-y-4">
      {/* Video Container */}
      <div className="relative w-full rounded-lg overflow-hidden border-2 border-gray-300 bg-black aspect-video shadow-lg">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur">
            <p className="text-white text-center text-lg font-semibold">Screen share not active</p>
          </div>
        )}
      </div>

      {/* Metadata Panel */}
      {isActive && Object.keys(settings).length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {settings.width && (
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">Resolution</p>
              <p className="text-lg font-bold text-gray-900">
                {settings.width}x{settings.height}
              </p>
            </div>
          )}
          {settings.frameRate && (
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">Frame Rate</p>
              <p className="text-lg font-bold text-gray-900">{Math.round(settings.frameRate)} fps</p>
            </div>
          )}
          {settings.displaySurface && (
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">Display Surface</p>
              <p className="text-lg font-bold text-gray-900 capitalize">{settings.displaySurface}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
