import { ScreenShareState } from '@/hooks/useScreenShare';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  state: ScreenShareState;
}

export const StatusBadge = ({ state }: StatusBadgeProps) => {
  const stateConfig = {
    idle: {
      label: 'Ready to Start',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-700',
      dotColor: 'bg-gray-500',
    },
    requesting: {
      label: 'Requesting Permission',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-700',
      dotColor: 'bg-yellow-500',
    },
    granted: {
      label: 'Screen Sharing Active',
      bgColor: 'bg-green-100',
      textColor: 'text-green-700',
      dotColor: 'bg-green-500',
    },
    cancelled: {
      label: 'Screen Sharing Cancelled',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-700',
      dotColor: 'bg-orange-500',
    },
    denied: {
      label: 'Permission Denied',
      bgColor: 'bg-red-100',
      textColor: 'text-red-700',
      dotColor: 'bg-red-500',
    },
    error: {
      label: 'Error Occurred',
      bgColor: 'bg-red-100',
      textColor: 'text-red-700',
      dotColor: 'bg-red-500',
    },
    stopped: {
      label: 'Screen Sharing Stopped',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-700',
      dotColor: 'bg-gray-500',
    },
  };

  const config = stateConfig[state];

  return (
    <div className={cn('inline-flex items-center gap-2 px-4 py-2 rounded-full', config.bgColor)}>
      <div className={cn('w-2 h-2 rounded-full animate-pulse', config.dotColor)} />
      <span className={cn('font-medium text-sm', config.textColor)}>{config.label}</span>
    </div>
  );
};
