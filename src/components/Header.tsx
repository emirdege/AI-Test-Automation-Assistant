'use client';

/**
 * Header Component
 * Application header with title and subtitle
 */

import { Sparkles } from 'lucide-react';
import { UI_LABELS } from '@/lib/constants';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg">
            <Sparkles className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {UI_LABELS.TITLE}
            </h1>
            <p className="text-primary-100 text-sm mt-1">
              {UI_LABELS.SUBTITLE}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
