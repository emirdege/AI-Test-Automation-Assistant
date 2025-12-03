/**
 * AI Test Automation Assistant - API Route Handler
 *
 * POST /api/analyze-test
 *
 * Analyzes test code and returns improvement suggestions
 * and optionally transformed code.
 */

import { NextRequest, NextResponse } from 'next/server';
import { callOpenRouter, OpenRouterError } from '@/lib/openrouter';
import { buildPrompt, parseAIResponse } from '@/lib/prompts';
import { validateRequest, validateResponse } from '@/lib/validation';
import { ERROR_MESSAGES } from '@/lib/constants';
import type { TestAnalysisResponse, ApiErrorResponse } from '@/types';

/**
 * POST handler for test analysis
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json<ApiErrorResponse>(
        { error: 'Geçersiz JSON formatı', details: 'Request body must be valid JSON' },
        { status: 400 }
      );
    }

    // Validate request
    const validationResult = validateRequest(body);
    if (!validationResult.success) {
      const errorMessage = validationResult.error.errors[0]?.message || ERROR_MESSAGES.INVALID_FRAMEWORK;
      return NextResponse.json<ApiErrorResponse>(
        { error: 'Doğrulama hatası', details: errorMessage },
        { status: 400 }
      );
    }

    const { code, sourceStack, targetStack, options } = validationResult.data;

    // Build prompt and call AI
    const messages = buildPrompt(code, sourceStack, targetStack, options);

    let aiResponse: string;
    try {
      aiResponse = await callOpenRouter(messages);
    } catch (error) {
      if (error instanceof OpenRouterError) {
        const statusCode = error.statusCode || 500;
        return NextResponse.json<ApiErrorResponse>(
          { error: error.message, details: error.details },
          { status: statusCode >= 400 && statusCode < 600 ? statusCode : 500 }
        );
      }
      throw error;
    }

    // Parse AI response
    let parsedResponse: ReturnType<typeof parseAIResponse>;
    try {
      parsedResponse = parseAIResponse(aiResponse);
    } catch {
      console.error('Failed to parse AI response');
      return NextResponse.json<ApiErrorResponse>(
        { error: ERROR_MESSAGES.PARSE_ERROR },
        { status: 500 }
      );
    }

    // Validate response structure
    const responseValidation = validateResponse(parsedResponse);
    if (!responseValidation.success) {
      console.error('AI response validation failed:', responseValidation.error);
      // Return what we have even if validation fails partially
      // This is more user-friendly than returning an error
    }

    // Build response
    const response: TestAnalysisResponse = {
      analysis: parsedResponse.analysis.map((item) => ({
        severity: item.severity,
        line: String(item.line),
        issue: item.issue,
        suggestion: item.suggestion,
      })),
      improvedCode: parsedResponse.improvedCode,
      warnings: parsedResponse.warnings,
    };

    return NextResponse.json<TestAnalysisResponse>(response);

  } catch (error) {
    // Log unexpected errors (without sensitive data)
    console.error('Unexpected error in analyze-test API:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : 'Unknown error',
    });

    return NextResponse.json<ApiErrorResponse>(
      { error: ERROR_MESSAGES.API_ERROR },
      { status: 500 }
    );
  }
}

/**
 * Handle unsupported methods
 */
export async function GET() {
  return NextResponse.json<ApiErrorResponse>(
    { error: 'Method not allowed', details: 'Use POST method for this endpoint' },
    { status: 405 }
  );
}
