import { useEffect, useRef, useState } from 'react';

export type ScreenShareState =
  | 'idle'
  | 'requesting'
  | 'granted'
  | 'cancelled'
  | 'denied'
  | 'error'
  | 'stopped';

export interface ScreenShareSettings {
  width?: number;
  height?: number;
  frameRate?: number;
  displaySurface?: string;
}

export const useScreenShare = () => {
  const [state, setState] = useState<ScreenShareState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [settings, setSettings] = useState<ScreenShareSettings>({});
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const trackRef = useRef<MediaStreamVideoTrack | null>(null);

  const startScreenShare = async () => {
    // Check if browser supports getDisplayMedia
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setState('error');
      setError('Your browser does not support screen sharing');
      return;
    }

    setState('requesting');
    setError(null);

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: { ideal: 30 } },
        audio: false,
      });

      streamRef.current = stream;
      const videoTrack = stream.getVideoTracks()[0];
      trackRef.current = videoTrack;

      // Attach stream to video element
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Extract settings from track
      const trackSettings = videoTrack.getSettings();
      setSettings({
        width: trackSettings.width,
        height: trackSettings.height,
        frameRate: trackSettings.frameRate,
        displaySurface: trackSettings.displaySurface,
      });

      setState('granted');

      // Listen for when user stops sharing
      videoTrack.onended = () => {
        stopScreenShare();
        setState('stopped');
      };
    } catch (err) {
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError') {
          setState('denied');
          setError('Permission denied. Screen sharing was not allowed.');
        } else if (err.name === 'AbortError') {
          setState('cancelled');
          setError('Screen sharing was cancelled.');
        } else {
          setState('error');
          setError(`Error: ${err.message}`);
        }
      } else {
        setState('error');
        setError('An unknown error occurred');
      }
    }
  };

  const stopScreenShare = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    trackRef.current = null;
    setState('idle');
    setError(null);
    setSettings({});
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return {
    state,
    error,
    settings,
    videoRef,
    startScreenShare,
    stopScreenShare,
    isSupported: !!navigator.mediaDevices?.getDisplayMedia,
  };
};
