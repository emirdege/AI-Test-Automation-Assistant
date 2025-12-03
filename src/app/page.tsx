'use client';

/**
 * AI Test Automation Assistant - Main Page
 */

import { useState, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Send, RefreshCw, AlertTriangle } from 'lucide-react';

import { Header } from '@/components/Header';
import { CodeInput } from '@/components/CodeInput';
import { FrameworkSelect } from '@/components/FrameworkSelect';
import { OptionsPanel } from '@/components/OptionsPanel';
import { AnalysisResults } from '@/components/AnalysisResults';
import { CodeOutput } from '@/components/CodeOutput';
import { ButtonSpinner } from '@/components/LoadingSpinner';

import { DEFAULT_OPTIONS, UI_LABELS, ERROR_MESSAGES, MAX_CODE_LENGTH } from '@/lib/constants';
import { saveFormState, loadFormState, DEFAULT_FORM_STATE } from '@/lib/storage';

import type { FormState, TestAnalysisResponse, FrameworkId, TargetStackOption, TransformOptions } from '@/types';

export default function Home() {
  // Form state
  const [code, setCode] = useState('');
  const [sourceStack, setSourceStack] = useState<FrameworkId>('selenium-csharp');
  const [targetStack, setTargetStack] = useState<TargetStackOption>('keep-same');
  const [options, setOptions] = useState<TransformOptions>(DEFAULT_OPTIONS);

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TestAnalysisResponse | null>(null);

  // Load saved form state on mount
  useEffect(() => {
    const saved = loadFormState();
    if (saved) {
      setCode(saved.code);
      setSourceStack(saved.sourceStack);
      setTargetStack(saved.targetStack);
      setOptions(saved.options);
    }
  }, []);

  // Save form state on changes
  useEffect(() => {
    const formState: FormState = { code, sourceStack, targetStack, options };
    saveFormState(formState);
  }, [code, sourceStack, targetStack, options]);

  // Handle form submission
  const handleSubmit = useCallback(async () => {
    // Validation
    if (!code.trim()) {
      toast.error(ERROR_MESSAGES.EMPTY_CODE);
      return;
    }

    if (code.length > MAX_CODE_LENGTH) {
      toast.error(ERROR_MESSAGES.CODE_TOO_LONG);
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/analyze-test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          sourceStack,
          targetStack,
          options,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.details || ERROR_MESSAGES.API_ERROR);
      }

      setResult(data as TestAnalysisResponse);
      toast.success('Analiz tamamlandı!');

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : ERROR_MESSAGES.API_ERROR;
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [code, sourceStack, targetStack, options]);

  // Handle retry
  const handleRetry = useCallback(() => {
    setError(null);
    handleSubmit();
  }, [handleSubmit]);

  // Handle copy success
  const handleCopySuccess = useCallback(() => {
    toast.success('Kod panoya kopyalandı!');
  }, []);

  // Check if form is valid
  const isFormValid = code.trim().length > 0 && code.length <= MAX_CODE_LENGTH;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Input Card */}
          <div className="card animate-fade-in">
            <div className="space-y-6">
              {/* Code Input */}
              <CodeInput
                value={code}
                onChange={setCode}
                disabled={isLoading}
              />

              {/* Framework Selection */}
              <FrameworkSelect
                sourceStack={sourceStack}
                targetStack={targetStack}
                onSourceChange={setSourceStack}
                onTargetChange={setTargetStack}
                disabled={isLoading}
              />

              {/* Options */}
              <OptionsPanel
                options={options}
                onChange={setOptions}
                disabled={isLoading}
              />

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  onClick={handleSubmit}
                  disabled={isLoading || !isFormValid}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <>
                      <ButtonSpinner />
                      {UI_LABELS.ANALYZING}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {UI_LABELS.ANALYZE_BUTTON}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="card animate-fade-in border-red-200 bg-red-50">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-red-800">Hata Oluştu</h3>
                  <p className="text-red-700 mt-1">{error}</p>
                  <button
                    onClick={handleRetry}
                    className="btn-secondary mt-3"
                  >
                    <RefreshCw className="w-4 h-4" />
                    {UI_LABELS.RETRY}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="space-y-6 animate-fade-in">
              {/* Analysis Results */}
              <div className="card">
                <AnalysisResults
                  analysis={result.analysis}
                  warnings={result.warnings}
                />
              </div>

              {/* Improved Code */}
              {result.improvedCode && (
                <div className="card">
                  <CodeOutput
                    code={result.improvedCode}
                    sourceStack={sourceStack}
                    targetStack={targetStack}
                    onCopy={handleCopySuccess}
                  />
                </div>
              )}
            </div>
          )}

          {/* Loading Placeholder */}
          {isLoading && (
            <div className="space-y-6">
              <div className="card animate-shimmer h-48" />
              <div className="card animate-shimmer h-64" />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-sm text-gray-500 border-t">
        <p>
          AI destekli test otomasyon asistanı. Sonuçları her zaman gözden geçirin.
        </p>
      </footer>
    </div>
  );
}
