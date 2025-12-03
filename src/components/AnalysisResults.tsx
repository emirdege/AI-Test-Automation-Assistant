'use client';

/**
 * AnalysisResults Component
 * Displays analysis suggestions grouped by severity
 */

import { AlertTriangle, AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { SEVERITY_CONFIG, UI_LABELS } from '@/lib/constants';
import type { AnalysisItem, Severity } from '@/types';

interface AnalysisResultsProps {
  analysis: AnalysisItem[];
  warnings?: string[];
}

const severityIcons: Record<Severity, React.ReactNode> = {
  critical: <AlertTriangle className="w-5 h-5 text-red-600" />,
  warning: <AlertCircle className="w-5 h-5 text-yellow-600" />,
  info: <Info className="w-5 h-5 text-blue-600" />,
};

function AnalysisItemCard({ item }: { item: AnalysisItem }) {
  const config = SEVERITY_CONFIG[item.severity];

  return (
    <div
      className={`
        p-4 rounded-lg border-l-4 ${config.borderColor} ${config.bgColor}
      `}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {severityIcons[item.severity]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-semibold uppercase ${config.textColor}`}>
              {config.label}
            </span>
            {item.line && (
              <span className="text-xs text-gray-500 bg-white/50 px-2 py-0.5 rounded">
                Satır: {item.line}
              </span>
            )}
          </div>
          <p className="text-gray-800 font-medium">{item.issue}</p>
          <p className="text-gray-600 text-sm mt-1">{item.suggestion}</p>
        </div>
      </div>
    </div>
  );
}

export function AnalysisResults({ analysis, warnings }: AnalysisResultsProps) {
  // Sort by severity: critical > warning > info
  const sortedAnalysis = [...analysis].sort((a, b) => {
    const order: Record<Severity, number> = { critical: 0, warning: 1, info: 2 };
    return order[a.severity] - order[b.severity];
  });

  // Count by severity
  const counts = {
    critical: analysis.filter((a) => a.severity === 'critical').length,
    warning: analysis.filter((a) => a.severity === 'warning').length,
    info: analysis.filter((a) => a.severity === 'info').length,
  };

  return (
    <div className="space-y-4">
      {/* Header with counts */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          {UI_LABELS.ANALYSIS_RESULTS}
        </h3>
        <div className="flex items-center gap-3 text-sm">
          {counts.critical > 0 && (
            <span className="flex items-center gap-1 text-red-600">
              <AlertTriangle className="w-4 h-4" />
              {counts.critical}
            </span>
          )}
          {counts.warning > 0 && (
            <span className="flex items-center gap-1 text-yellow-600">
              <AlertCircle className="w-4 h-4" />
              {counts.warning}
            </span>
          )}
          {counts.info > 0 && (
            <span className="flex items-center gap-1 text-blue-600">
              <Info className="w-4 h-4" />
              {counts.info}
            </span>
          )}
        </div>
      </div>

      {/* Analysis items */}
      {sortedAnalysis.length > 0 ? (
        <div className="space-y-3">
          {sortedAnalysis.map((item, index) => (
            <AnalysisItemCard key={index} item={item} />
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-200">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <p className="text-green-800">{UI_LABELS.NO_ISSUES}</p>
        </div>
      )}

      {/* Warnings */}
      {warnings && warnings.length > 0 && (
        <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="font-medium text-amber-800 mb-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {UI_LABELS.WARNINGS}
          </h4>
          <ul className="list-disc list-inside space-y-1 text-amber-700 text-sm">
            {warnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
