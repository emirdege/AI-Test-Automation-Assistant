'use client';

/**
 * CodeInput Component
 * Large textarea for test code input with character counter
 */

import { useCallback } from 'react';
import { Code2 } from 'lucide-react';
import { UI_LABELS, MAX_CODE_LENGTH } from '@/lib/constants';

interface CodeInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function CodeInput({ value, onChange, disabled = false }: CodeInputProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  const charCount = value.length;
  const isOverLimit = charCount > MAX_CODE_LENGTH;

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <Code2 className="w-4 h-4" />
        {UI_LABELS.CODE_INPUT_LABEL}
      </label>

      <div className="relative">
        <textarea
          value={value}
          onChange={handleChange}
          disabled={disabled}
          placeholder={UI_LABELS.CODE_INPUT_PLACEHOLDER}
          rows={15}
          className={`
            w-full px-4 py-3
            font-mono text-sm
            border rounded-lg
            resize-y min-h-[300px]
            focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            disabled:bg-gray-100 disabled:cursor-not-allowed
            ${isOverLimit ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}
          `}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />

        <div
          className={`
            absolute bottom-2 right-2
            text-xs px-2 py-1 rounded
            ${isOverLimit ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'}
          `}
        >
          {charCount.toLocaleString()} / {MAX_CODE_LENGTH.toLocaleString()} {UI_LABELS.CHARACTERS}
        </div>
      </div>

      {isOverLimit && (
        <p className="text-sm text-red-600">
          Kod {MAX_CODE_LENGTH.toLocaleString()} karakter limitini aşıyor.
        </p>
      )}
    </div>
  );
}
