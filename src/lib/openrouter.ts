/**
 * AI Test Automation Assistant - OpenRouter API Helper
 *
 * This module handles all communication with the OpenRouter API.
 * API keys are only accessed server-side and never exposed to clients.
 */

import type { ChatMessage } from '@/types';
import { API_TIMEOUT } from './constants';

/**
 * OpenRouter API endpoint
 */
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Default model if not specified
 */
const DEFAULT_MODEL = 'google/gemma-3-27b-it:free';

/**
 * Custom error class for OpenRouter API errors
 */
export class OpenRouterError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public details?: string
  ) {
    super(message);
    this.name = 'OpenRouterError';
  }
}

/**
 * Call OpenRouter API with chat messages
 *
 * @param messages - Array of chat messages
 * @returns The assistant's response content
 * @throws OpenRouterError if the API call fails
 */
export async function callOpenRouter(messages: ChatMessage[]): Promise<string> {
  // Get API key from environment (server-side only)
  const apiKey = process.env.OPENROUTER_API_KEY;
  const modelId = process.env.MODEL_ID || DEFAULT_MODEL;

  if (!apiKey) {
    console.error('OpenRouter API key is not configured');
    throw new OpenRouterError(
      'API yapılandırması eksik',
      500,
      'OPENROUTER_API_KEY environment variable is not set'
    );
  }

  // Create abort controller for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
        'X-Title': 'AI Test Automation Assistant',
      },
      body: JSON.stringify({
        model: modelId,
        messages,
        temperature: 0.3,
        max_tokens: 4096,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // Handle non-OK responses
    if (!response.ok) {
      const errorText = await response.text();

      // Log error without exposing API key
      console.error(`OpenRouter API error: ${response.status}`, {
        statusText: response.statusText,
        // Don't log the actual error text in production as it might contain sensitive info
      });

      if (response.status === 401) {
        throw new OpenRouterError('API kimlik doğrulama hatası', 401);
      }
      if (response.status === 429) {
        throw new OpenRouterError('API istek limiti aşıldı', 429);
      }
      if (response.status >= 500) {
        throw new OpenRouterError('AI servisi geçici olarak kullanılamıyor', response.status);
      }

      throw new OpenRouterError(
        'AI servisi hatası',
        response.status,
        errorText
      );
    }

    // Parse response
    const data = await response.json();

    // Validate response structure
    if (!data.choices?.[0]?.message?.content) {
      console.error('Invalid OpenRouter response structure');
      throw new OpenRouterError('Geçersiz API yanıtı', 500);
    }

    return data.choices[0].message.content;

  } catch (error) {
    clearTimeout(timeoutId);

    // Handle abort (timeout)
    if (error instanceof Error && error.name === 'AbortError') {
      throw new OpenRouterError(
        'İstek zaman aşımına uğradı',
        504,
        `Request timed out after ${API_TIMEOUT}ms`
      );
    }

    // Re-throw OpenRouter errors
    if (error instanceof OpenRouterError) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new OpenRouterError(
        'Bağlantı hatası',
        0,
        'Network request failed'
      );
    }

    // Unknown error
    console.error('Unexpected error in OpenRouter call:', error);
    throw new OpenRouterError(
      'Beklenmeyen bir hata oluştu',
      500,
      error instanceof Error ? error.message : 'Unknown error'
    );
  }
}
