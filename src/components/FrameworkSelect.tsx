'use client';

/**
 * FrameworkSelect Component
 * Dropdown selectors for source and target frameworks
 */

import { useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { SUPPORTED_FRAMEWORKS, FRAMEWORK_CATEGORIES, UI_LABELS } from '@/lib/constants';
import type { FrameworkId, TargetStackOption } from '@/types';

interface FrameworkSelectProps {
  sourceStack: FrameworkId;
  targetStack: TargetStackOption;
  onSourceChange: (value: FrameworkId) => void;
  onTargetChange: (value: TargetStackOption) => void;
  disabled?: boolean;
}

export function FrameworkSelect({
  sourceStack,
  targetStack,
  onSourceChange,
  onTargetChange,
  disabled = false,
}: FrameworkSelectProps) {
  const handleSourceChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onSourceChange(e.target.value as FrameworkId);
    },
    [onSourceChange]
  );

  const handleTargetChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onTargetChange(e.target.value as TargetStackOption);
    },
    [onTargetChange]
  );

  // Group frameworks by category
  const frameworksByCategory = FRAMEWORK_CATEGORIES.map((category) => ({
    category,
    frameworks: SUPPORTED_FRAMEWORKS.filter((f) => f.category === category),
  }));

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      {/* Source Framework */}
      <div className="flex-1 w-full sm:w-auto">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {UI_LABELS.SOURCE_FRAMEWORK}
        </label>
        <select
          value={sourceStack}
          onChange={handleSourceChange}
          disabled={disabled}
          className="
            w-full px-3 py-2
            border border-gray-300 rounded-lg
            bg-white
            focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            disabled:bg-gray-100 disabled:cursor-not-allowed
          "
        >
          {frameworksByCategory.map(({ category, frameworks }) => (
            <optgroup key={category} label={category}>
              {frameworks.map((framework) => (
                <option key={framework.id} value={framework.id}>
                  {framework.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* Arrow */}
      <div className="hidden sm:flex items-center justify-center pt-6">
        <ArrowRight className="w-5 h-5 text-gray-400" />
      </div>

      {/* Target Framework */}
      <div className="flex-1 w-full sm:w-auto">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {UI_LABELS.TARGET_FRAMEWORK}
        </label>
        <select
          value={targetStack}
          onChange={handleTargetChange}
          disabled={disabled}
          className="
            w-full px-3 py-2
            border border-gray-300 rounded-lg
            bg-white
            focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            disabled:bg-gray-100 disabled:cursor-not-allowed
          "
        >
          <option value="keep-same">{UI_LABELS.KEEP_SAME}</option>
          <optgroup label="───────────">
            {/* This is just a separator, not selectable */}
          </optgroup>
          {frameworksByCategory.map(({ category, frameworks }) => (
            <optgroup key={category} label={category}>
              {frameworks.map((framework) => (
                <option key={framework.id} value={framework.id}>
                  {framework.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
    </div>
  );
}
