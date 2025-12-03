/**
 * AI Test Automation Assistant - Session Storage Helpers
 */

import type { FormState, FrameworkId, TransformOptions } from '@/types';
import { DEFAULT_OPTIONS } from './constants';

const STORAGE_KEY = 'ai-test-assistant-form';

/**
 * Default form state
 */
export const DEFAULT_FORM_STATE: FormState = {
  code: '',
  sourceStack: 'selenium-csharp' as FrameworkId,
  targetStack: 'keep-same',
  options: DEFAULT_OPTIONS,
};

/**
 * Save form state to session storage
 */
export function saveFormState(state: FormState): void {
  if (typeof window === 'undefined') return;

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Failed to save form state:', error);
  }
}

/**
 * Load form state from session storage
 */
export function loadFormState(): FormState | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as FormState;

    // Validate the loaded state has expected structure
    if (
      typeof parsed.code !== 'string' ||
      typeof parsed.sourceStack !== 'string' ||
      typeof parsed.targetStack !== 'string' ||
      typeof parsed.options !== 'object'
    ) {
      return null;
    }

    return parsed;
  } catch (error) {
    console.warn('Failed to load form state:', error);
    return null;
  }
}

/**
 * Clear form state from session storage
 */
export function clearFormState(): void {
  if (typeof window === 'undefined') return;

  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Failed to clear form state:', error);
  }
}

/**
 * Update specific form field in storage
 */
export function updateFormField<K extends keyof FormState>(
  field: K,
  value: FormState[K]
): void {
  const current = loadFormState() || DEFAULT_FORM_STATE;
  saveFormState({ ...current, [field]: value });
}

/**
 * Update transformation options in storage
 */
export function updateOptions(options: Partial<TransformOptions>): void {
  const current = loadFormState() || DEFAULT_FORM_STATE;
  saveFormState({
    ...current,
    options: { ...current.options, ...options },
  });
}
