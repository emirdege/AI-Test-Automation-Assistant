/**
 * AI Test Automation Assistant - Validation Schemas
 */

import { z } from 'zod';
import { MAX_CODE_LENGTH, ERROR_MESSAGES } from './constants';

/**
 * Framework ID enum for validation
 */
const frameworkIdEnum = z.enum([
  'selenium-csharp',
  'selenium-java',
  'selenium-python',
  'selenium-js',
  'playwright-ts',
  'playwright-js',
  'playwright-python',
  'playwright-csharp',
  'cypress-js',
  'cypress-ts',
  'testcafe-js',
  'testcafe-ts',
  'webdriverio-js',
  'webdriverio-ts',
]);

/**
 * Transform options schema
 */
export const TransformOptionsSchema = z.object({
  optimizeWaits: z.boolean(),
  addComments: z.boolean(),
  usePageObject: z.boolean(),
});

/**
 * Test analysis request schema
 */
export const TestAnalysisRequestSchema = z.object({
  code: z
    .string()
    .min(1, ERROR_MESSAGES.EMPTY_CODE)
    .max(MAX_CODE_LENGTH, ERROR_MESSAGES.CODE_TOO_LONG),

  sourceStack: frameworkIdEnum,

  targetStack: z.union([frameworkIdEnum, z.literal('keep-same')]),

  options: TransformOptionsSchema,
});

/**
 * Analysis item schema (for AI response validation)
 */
export const AnalysisItemSchema = z.object({
  severity: z.enum(['critical', 'warning', 'info']),
  line: z.string(),
  issue: z.string(),
  suggestion: z.string(),
});

/**
 * Test analysis response schema (for AI response validation)
 */
export const TestAnalysisResponseSchema = z.object({
  analysis: z.array(AnalysisItemSchema),
  improvedCode: z.string(),
  warnings: z.array(z.string()).optional(),
});

/**
 * Validate test analysis request
 */
export function validateRequest(data: unknown) {
  return TestAnalysisRequestSchema.safeParse(data);
}

/**
 * Validate AI response
 */
export function validateResponse(data: unknown) {
  return TestAnalysisResponseSchema.safeParse(data);
}

/**
 * Type exports for use with schemas
 */
export type ValidatedRequest = z.infer<typeof TestAnalysisRequestSchema>;
export type ValidatedResponse = z.infer<typeof TestAnalysisResponseSchema>;
