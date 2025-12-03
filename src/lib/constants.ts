/**
 * AI Test Automation Assistant - Constants
 */

import type { FrameworkOption, FrameworkCategory, TransformOptions } from '@/types';

/**
 * Supported test automation frameworks
 */
export const SUPPORTED_FRAMEWORKS: FrameworkOption[] = [
  // Selenium
  { id: 'selenium-csharp', name: 'Selenium C#', category: 'Selenium', language: 'csharp' },
  { id: 'selenium-java', name: 'Selenium Java', category: 'Selenium', language: 'java' },
  { id: 'selenium-python', name: 'Selenium Python', category: 'Selenium', language: 'python' },
  { id: 'selenium-js', name: 'Selenium JavaScript', category: 'Selenium', language: 'javascript' },

  // Playwright
  { id: 'playwright-ts', name: 'Playwright TypeScript', category: 'Playwright', language: 'typescript' },
  { id: 'playwright-js', name: 'Playwright JavaScript', category: 'Playwright', language: 'javascript' },
  { id: 'playwright-python', name: 'Playwright Python', category: 'Playwright', language: 'python' },
  { id: 'playwright-csharp', name: 'Playwright C#', category: 'Playwright', language: 'csharp' },

  // Cypress
  { id: 'cypress-js', name: 'Cypress JavaScript', category: 'Cypress', language: 'javascript' },
  { id: 'cypress-ts', name: 'Cypress TypeScript', category: 'Cypress', language: 'typescript' },

  // TestCafe
  { id: 'testcafe-js', name: 'TestCafe JavaScript', category: 'TestCafe', language: 'javascript' },
  { id: 'testcafe-ts', name: 'TestCafe TypeScript', category: 'TestCafe', language: 'typescript' },

  // WebDriverIO
  { id: 'webdriverio-js', name: 'WebDriverIO JavaScript', category: 'WebDriverIO', language: 'javascript' },
  { id: 'webdriverio-ts', name: 'WebDriverIO TypeScript', category: 'WebDriverIO', language: 'typescript' },
] as const;

/**
 * Framework categories for grouping
 */
export const FRAMEWORK_CATEGORIES: FrameworkCategory[] = [
  'Selenium',
  'Playwright',
  'Cypress',
  'TestCafe',
  'WebDriverIO',
];

/**
 * Default transformation options
 */
export const DEFAULT_OPTIONS: TransformOptions = {
  optimizeWaits: true,
  addComments: false,
  usePageObject: false,
};

/**
 * Maximum code input length (characters)
 */
export const MAX_CODE_LENGTH = 10000;

/**
 * API timeout in milliseconds
 */
export const API_TIMEOUT = 30000;

/**
 * Error messages (Turkish)
 */
export const ERROR_MESSAGES = {
  EMPTY_CODE: 'Lütfen analiz edilecek test kodunu girin.',
  CODE_TOO_LONG: `Test kodu ${MAX_CODE_LENGTH.toLocaleString()} karakteri aşamaz.`,
  INVALID_FRAMEWORK: 'Geçersiz framework seçimi.',
  API_ERROR: 'AI servisi şu an kullanılamıyor. Lütfen tekrar deneyin.',
  TIMEOUT: 'Analiz zaman aşımına uğradı. Daha kısa kod deneyin.',
  PARSE_ERROR: 'Analiz sonuçları işlenemedi. Lütfen tekrar deneyin.',
  NETWORK_ERROR: 'Bağlantı hatası. İnternet bağlantınızı kontrol edin.',
} as const;

/**
 * Success messages (Turkish)
 */
export const SUCCESS_MESSAGES = {
  COPIED: 'Kod panoya kopyalandı!',
  ANALYSIS_COMPLETE: 'Analiz tamamlandı.',
} as const;

/**
 * UI Labels (Turkish)
 */
export const UI_LABELS = {
  TITLE: 'AI Test Automation Assistant',
  SUBTITLE: 'UI test kodlarınızı analiz edin, iyileştirin ve dönüştürün',
  CODE_INPUT_LABEL: 'Test Kodu',
  CODE_INPUT_PLACEHOLDER: 'Test kodunuzu buraya yapıştırın...',
  SOURCE_FRAMEWORK: 'Kaynak Framework',
  TARGET_FRAMEWORK: 'Hedef Framework',
  KEEP_SAME: 'Aynı Kalsın',
  OPTIMIZE_WAITS: 'Wait ve selector optimizasyonu',
  ADD_COMMENTS: 'Açıklayıcı yorumlar ekle',
  USE_PAGE_OBJECT: 'Page Object pattern uygula',
  ANALYZE_BUTTON: 'Analiz Et ve Dönüştür',
  ANALYZING: 'Analiz ediliyor...',
  ANALYSIS_RESULTS: 'Analiz Sonuçları',
  IMPROVED_CODE: 'İyileştirilmiş Kod',
  COPY_CODE: 'Kodu Kopyala',
  RETRY: 'Tekrar Dene',
  WARNINGS: 'Uyarılar',
  NO_ISSUES: 'Herhangi bir sorun tespit edilmedi.',
  CHARACTERS: 'karakter',
} as const;

/**
 * Severity labels and colors
 */
export const SEVERITY_CONFIG = {
  critical: {
    label: 'Kritik',
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
    borderColor: 'border-red-300',
    icon: '🔴',
  },
  warning: {
    label: 'Uyarı',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-800',
    borderColor: 'border-yellow-300',
    icon: '🟡',
  },
  info: {
    label: 'Bilgi',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-300',
    icon: '🔵',
  },
} as const;
