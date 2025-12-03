'use client';

/**
 * OptionsPanel Component
 * Checkboxes for transformation options
 */

import { useCallback } from 'react';
import { Settings2, Zap, MessageSquare, Layers } from 'lucide-react';
import { UI_LABELS } from '@/lib/constants';
import type { TransformOptions } from '@/types';

interface OptionsPanelProps {
  options: TransformOptions;
  onChange: (options: TransformOptions) => void;
  disabled?: boolean;
}

interface OptionItemProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  icon: React.ReactNode;
}

function OptionItem({ id, label, description, checked, onChange, disabled, icon }: OptionItemProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.checked);
    },
    [onChange]
  );

  return (
    <label
      htmlFor={id}
      className={`
        flex items-start gap-3 p-3 rounded-lg border cursor-pointer
        transition-colors duration-150
        ${checked ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className="
          mt-1 h-4 w-4
          text-primary-600
          border-gray-300 rounded
          focus:ring-primary-500
          disabled:cursor-not-allowed
        "
      />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-primary-600">{icon}</span>
          <span className="font-medium text-gray-900">{label}</span>
        </div>
        <p className="text-sm text-gray-500 mt-0.5">{description}</p>
      </div>
    </label>
  );
}

export function OptionsPanel({ options, onChange, disabled = false }: OptionsPanelProps) {
  const handleOptionChange = useCallback(
    (key: keyof TransformOptions) => (checked: boolean) => {
      onChange({ ...options, [key]: checked });
    },
    [options, onChange]
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <Settings2 className="w-4 h-4" />
        <span>Dönüştürme Seçenekleri</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <OptionItem
          id="optimizeWaits"
          label={UI_LABELS.OPTIMIZE_WAITS}
          description="Hard wait'leri explicit wait'lerle değiştir"
          checked={options.optimizeWaits}
          onChange={handleOptionChange('optimizeWaits')}
          disabled={disabled}
          icon={<Zap className="w-4 h-4" />}
        />

        <OptionItem
          id="addComments"
          label={UI_LABELS.ADD_COMMENTS}
          description="Koda açıklayıcı yorumlar ekle"
          checked={options.addComments}
          onChange={handleOptionChange('addComments')}
          disabled={disabled}
          icon={<MessageSquare className="w-4 h-4" />}
        />

        <OptionItem
          id="usePageObject"
          label={UI_LABELS.USE_PAGE_OBJECT}
          description="Selector'ları Page Object sınıfına taşı"
          checked={options.usePageObject}
          onChange={handleOptionChange('usePageObject')}
          disabled={disabled}
          icon={<Layers className="w-4 h-4" />}
        />
      </div>
    </div>
  );
}
