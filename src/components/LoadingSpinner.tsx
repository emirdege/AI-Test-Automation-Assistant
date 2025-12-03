'use client';

/**
 * LoadingSpinner Component
 * Animated loading indicator
 */

import { Loader2 } from 'lucide-react';
import { UI_LABELS } from '@/lib/constants';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export function LoadingSpinner({ message = UI_LABELS.ANALYZING, size = 'md' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <Loader2 className={`${sizeClasses[size]} text-primary-600 animate-spin`} />
      <p className="text-gray-600 text-sm animate-pulse">{message}</p>
    </div>
  );
}

/**
 * Full page loading overlay
 */
export function LoadingOverlay({ message }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-8">
        <LoadingSpinner message={message} size="lg" />
      </div>
    </div>
  );
}

/**
 * Inline loading indicator for buttons
 */
export function ButtonSpinner() {
  return <Loader2 className="w-4 h-4 animate-spin" />;
}
