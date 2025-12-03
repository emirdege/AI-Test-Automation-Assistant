'use client';

/**
 * CodeOutput Component
 * Displays improved code with syntax highlighting and copy functionality
 */

import { useState, useCallback } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, Code2 } from 'lucide-react';
import { UI_LABELS, SUCCESS_MESSAGES } from '@/lib/constants';
import { getLanguageForFramework } from '@/lib/prompts';
import type { FrameworkId, TargetStackOption } from '@/types';

interface CodeOutputProps {
  code: string;
  sourceStack: FrameworkId;
  targetStack: TargetStackOption;
  onCopy?: () => void;
}

export function CodeOutput({ code, sourceStack, targetStack, onCopy }: CodeOutputProps) {
  const [copied, setCopied] = useState(false);

  const language = getLanguageForFramework(targetStack, sourceStack);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  }, [code, onCopy]);

  if (!code) return null;

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Code2 className="w-5 h-5" />
          {UI_LABELS.IMPROVED_CODE}
        </h3>
        <button
          onClick={handleCopy}
          className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium
            transition-all duration-200
            ${copied
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }
          `}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              {SUCCESS_MESSAGES.COPIED}
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              {UI_LABELS.COPY_CODE}
            </>
          )}
        </button>
      </div>

      {/* Code block */}
      <div className="rounded-lg overflow-hidden shadow-lg border border-gray-700">
        <SyntaxHighlighter
          language={language}
          style={oneDark}
          showLineNumbers
          customStyle={{
            margin: 0,
            padding: '1rem',
            fontSize: '0.875rem',
            lineHeight: 1.5,
            maxHeight: '500px',
            overflowY: 'auto',
          }}
          lineNumberStyle={{
            minWidth: '2.5em',
            paddingRight: '1em',
            color: '#636d83',
            userSelect: 'none',
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>

      {/* Language badge */}
      <div className="flex justify-end">
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
          {language.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
