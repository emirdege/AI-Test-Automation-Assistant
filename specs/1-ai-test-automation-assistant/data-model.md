# Veri Modeli

**Özellik**: AI Test Automation Assistant
**Tarih**: 2025-12-03

---

## Entity İlişki Diyagramı

```
┌─────────────────────┐
│ TestAnalysisRequest │
├─────────────────────┤
│ code: string        │
│ sourceStack: string │
│ targetStack: string │
│ options: Options    │───────┐
└─────────────────────┘       │
                              ▼
                    ┌─────────────────────┐
                    │ TransformOptions    │
                    ├─────────────────────┤
                    │ optimizeWaits: bool │
                    │ addComments: bool   │
                    │ usePageObject: bool │
                    └─────────────────────┘

┌──────────────────────┐
│ TestAnalysisResponse │
├──────────────────────┤
│ analysis: Analysis[] │───────┐
│ improvedCode: string │       │
│ warnings: string[]   │       │
└──────────────────────┘       │
                               ▼
                    ┌─────────────────────┐
                    │ AnalysisItem        │
                    ├─────────────────────┤
                    │ severity: Severity  │
                    │ line: string        │
                    │ issue: string       │
                    │ suggestion: string  │
                    └─────────────────────┘

┌─────────────────────┐
│ SupportedFramework  │
├─────────────────────┤
│ id: string          │
│ name: string        │
│ category: string    │
│ language: string    │
└─────────────────────┘
```

---

## TypeScript Tip Tanımları

### Temel Tipler

```typescript
// types/index.ts

/**
 * Desteklenen test framework'leri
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
 * Framework kategorileri
 */
export type FrameworkCategory =
  | 'Selenium'
  | 'Playwright'
  | 'Cypress'
  | 'TestCafe'
  | 'WebDriverIO';

/**
 * Analiz önem derecesi
 */
export type Severity = 'critical' | 'warning' | 'info';

/**
 * Hedef stack seçeneği ("keep-same" dahil)
 */
export type TargetStackOption = FrameworkId | 'keep-same';
```

### Request/Response Tipleri

```typescript
/**
 * Dönüştürme seçenekleri
 */
export interface TransformOptions {
  /** Wait ve selector optimizasyonu uygula */
  optimizeWaits: boolean;

  /** Açıklayıcı yorumlar ekle */
  addComments: boolean;

  /** Page Object pattern uygula */
  usePageObject: boolean;
}

/**
 * API isteği için giriş verisi
 */
export interface TestAnalysisRequest {
  /** Analiz edilecek test kodu */
  code: string;

  /** Kaynak framework (zorunlu) */
  sourceStack: FrameworkId;

  /** Hedef framework (keep-same = aynı kalsın) */
  targetStack: TargetStackOption;

  /** Dönüştürme seçenekleri */
  options: TransformOptions;
}

/**
 * Tek bir analiz öğesi
 */
export interface AnalysisItem {
  /** Önem derecesi: critical, warning, info */
  severity: Severity;

  /** Satır numarası veya aralık (ör: "15" veya "10-25") */
  line: string;

  /** Tespit edilen sorun */
  issue: string;

  /** Önerilen çözüm */
  suggestion: string;
}

/**
 * API yanıt verisi
 */
export interface TestAnalysisResponse {
  /** Analiz sonuçları listesi */
  analysis: AnalysisItem[];

  /** İyileştirilmiş/dönüştürülmüş kod */
  improvedCode: string;

  /** Uyarılar (varsa) */
  warnings?: string[];
}

/**
 * API hata yanıtı
 */
export interface ApiErrorResponse {
  /** Hata mesajı */
  error: string;

  /** Detaylı açıklama (opsiyonel) */
  details?: string;
}
```

### UI State Tipleri

```typescript
/**
 * Form durumu
 */
export interface FormState {
  code: string;
  sourceStack: FrameworkId;
  targetStack: TargetStackOption;
  options: TransformOptions;
}

/**
 * Uygulama durumu
 */
export interface AppState {
  /** Yükleniyor mu? */
  isLoading: boolean;

  /** Hata mesajı */
  error: string | null;

  /** Analiz sonuçları */
  result: TestAnalysisResponse | null;

  /** Son form değerleri (session persistence için) */
  lastFormState: FormState | null;
}

/**
 * Framework tanımı (UI için)
 */
export interface FrameworkOption {
  id: FrameworkId;
  name: string;
  category: FrameworkCategory;
  language: string;
}
```

---

## Validation Kuralları

### TestAnalysisRequest Validation

```typescript
import { z } from 'zod';

export const TransformOptionsSchema = z.object({
  optimizeWaits: z.boolean(),
  addComments: z.boolean(),
  usePageObject: z.boolean(),
});

export const TestAnalysisRequestSchema = z.object({
  code: z
    .string()
    .min(1, 'Test kodu boş olamaz')
    .max(10000, 'Test kodu 10.000 karakteri aşamaz'),

  sourceStack: z.enum([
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
  ]),

  targetStack: z.union([
    z.enum([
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
    ]),
    z.literal('keep-same'),
  ]),

  options: TransformOptionsSchema,
});
```

### AnalysisItem Validation (AI Response)

```typescript
export const AnalysisItemSchema = z.object({
  severity: z.enum(['critical', 'warning', 'info']),
  line: z.string(),
  issue: z.string(),
  suggestion: z.string(),
});

export const TestAnalysisResponseSchema = z.object({
  analysis: z.array(AnalysisItemSchema),
  improvedCode: z.string(),
  warnings: z.array(z.string()).optional(),
});
```

---

## Sabit Veriler (Constants)

### Desteklenen Framework'ler

```typescript
// lib/constants.ts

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

export const FRAMEWORK_CATEGORIES: FrameworkCategory[] = [
  'Selenium',
  'Playwright',
  'Cypress',
  'TestCafe',
  'WebDriverIO',
];

export const DEFAULT_OPTIONS: TransformOptions = {
  optimizeWaits: true,
  addComments: false,
  usePageObject: false,
};
```

---

## State Yönetimi

### Session Persistence

Kullanıcının son seçimlerini tarayıcı oturumunda saklamak için:

```typescript
// lib/storage.ts

const STORAGE_KEY = 'ai-test-assistant-form';

export function saveFormState(state: FormState): void {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function loadFormState(): FormState | null {
  if (typeof window === 'undefined') return null;

  const stored = sessionStorage.getItem(STORAGE_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as FormState;
  } catch {
    return null;
  }
}

export function clearFormState(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}
```
