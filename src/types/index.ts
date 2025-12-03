/**
 * AI Test Automation Assistant - Type Definitions
 */

// ============================================
// Framework Types
// ============================================

/**
 * Supported test framework identifiers
 */
export type FrameworkId =
  | 'selenium-csharp'
  | 'selenium-java'
  | 'selenium-python'
  | 'selenium-js'
  | 'playwright-ts'
  | 'playwright-js'
  | 'playwright-python'
  | 'playwright-csharp'
  | 'cypress-js'
  | 'cypress-ts'
  | 'testcafe-js'
  | 'testcafe-ts'
  | 'webdriverio-js'
  | 'webdriverio-ts';

/**
 * Framework categories
 */
export type FrameworkCategory =
  | 'Selenium'
  | 'Playwright'
  | 'Cypress'
  | 'TestCafe'
  | 'WebDriverIO';

/**
 * Analysis severity levels
 */
export type Severity = 'critical' | 'warning' | 'info';

/**
 * Target stack option (including "keep-same")
 */
export type TargetStackOption = FrameworkId | 'keep-same';

// ============================================
// Request/Response Types
// ============================================

/**
 * Transformation options
 */
export interface TransformOptions {
  /** Apply wait and selector optimization */
  optimizeWaits: boolean;

  /** Add explanatory comments */
  addComments: boolean;

  /** Apply Page Object pattern */
  usePageObject: boolean;
}

/**
 * API request input data
 */
export interface TestAnalysisRequest {
  /** Test code to analyze */
  code: string;

  /** Source framework (required) */
  sourceStack: FrameworkId;

  /** Target framework (keep-same = same as source) */
  targetStack: TargetStackOption;

  /** Transformation options */
  options: TransformOptions;
}

/**
 * Single analysis item
 */
export interface AnalysisItem {
  /** Severity: critical, warning, info */
  severity: Severity;

  /** Line number or range (e.g., "15" or "10-25") */
  line: string;

  /** Detected issue */
  issue: string;

  /** Suggested solution */
  suggestion: string;
}

/**
 * API response data
 */
export interface TestAnalysisResponse {
  /** Analysis results list */
  analysis: AnalysisItem[];

  /** Improved/transformed code */
  improvedCode: string;

  /** Warnings (if any) */
  warnings?: string[];
}

/**
 * API error response
 */
export interface ApiErrorResponse {
  /** Error message */
  error: string;

  /** Detailed description (optional) */
  details?: string;
}

// ============================================
// UI State Types
// ============================================

/**
 * Form state
 */
export interface FormState {
  code: string;
  sourceStack: FrameworkId;
  targetStack: TargetStackOption;
  options: TransformOptions;
}

/**
 * Application state
 */
export interface AppState {
  /** Is loading? */
  isLoading: boolean;

  /** Error message */
  error: string | null;

  /** Analysis results */
  result: TestAnalysisResponse | null;
}

/**
 * Framework definition (for UI)
 */
export interface FrameworkOption {
  id: FrameworkId;
  name: string;
  category: FrameworkCategory;
  language: string;
}

// ============================================
// OpenRouter Types
// ============================================

/**
 * Chat message for OpenRouter API
 */
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}
