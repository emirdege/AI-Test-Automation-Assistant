/**
 * AI Test Automation Assistant - Prompt Templates
 */

import type { ChatMessage, FrameworkId, TargetStackOption, TransformOptions } from '@/types';
import { SUPPORTED_FRAMEWORKS } from './constants';

/**
 * Get framework display name
 */
function getFrameworkName(id: FrameworkId | 'keep-same'): string {
  if (id === 'keep-same') return 'aynı framework';
  const framework = SUPPORTED_FRAMEWORKS.find((f) => f.id === id);
  return framework?.name || id;
}

/**
 * Get language for syntax highlighting
 */
export function getLanguageForFramework(id: FrameworkId | 'keep-same', sourceId?: FrameworkId): string {
  const frameworkId = id === 'keep-same' ? sourceId : id;
  if (!frameworkId) return 'typescript';

  const framework = SUPPORTED_FRAMEWORKS.find((f) => f.id === frameworkId);
  return framework?.language || 'typescript';
}

/**
 * System prompt for the AI
 */
const SYSTEM_PROMPT = `Sen uzman bir UI test otomasyon mühendisisin. Görevin:
1. Test kodunu detaylı analiz etmek
2. Anti-pattern'ları ve potansiyel sorunları tespit etmek
3. Spesifik satır numaraları ile iyileştirme önerileri sunmak
4. İstenirse kodu farklı bir framework'e dönüştürmek
5. İstenirse Page Object pattern uygulamak

ANALİZ KRİTERLERİ:
- Thread.Sleep, waitForTimeout gibi hard-coded beklemeler (critical)
- Kırılgan XPath veya CSS selector'lar (warning)
- Eksik veya yetersiz assertion'lar (warning)
- Race condition riskleri (critical)
- Inline selector'lar (Page Object olmadan) (info)
- Magic string'ler ve hard-coded değerler (info)
- Hata yönetimi eksiklikleri (warning)

ÖNEMLİ KURALLAR:
- Her sorunu tespit ettiğin satır numarası ile belirt
- Önerilerin uygulanabilir ve spesifik olsun
- Dönüştürme yaparken hedef framework'ün best practice'lerini uygula
- JSON formatında yanıt ver, başka metin ekleme

YANIT FORMATI (JSON):
{
  "analysis": [
    {
      "severity": "critical|warning|info",
      "line": "satır numarası veya aralık",
      "issue": "tespit edilen sorun",
      "suggestion": "önerilen çözüm"
    }
  ],
  "improved_code": "iyileştirilmiş/dönüştürülmüş kod",
  "warnings": ["varsa uyarı mesajları"]
}`;

/**
 * Build user prompt based on request parameters
 */
function buildUserPrompt(
  code: string,
  sourceStack: FrameworkId,
  targetStack: TargetStackOption,
  options: TransformOptions
): string {
  const sourceName = getFrameworkName(sourceStack);
  const targetName = getFrameworkName(targetStack);
  const isConversion = targetStack !== 'keep-same' && targetStack !== sourceStack;

  let prompt = `## Analiz İsteği

**Kaynak Framework:** ${sourceName}
**Hedef Framework:** ${targetName}${isConversion ? ' (dönüştürme gerekli)' : ' (aynı framework)'}

**Aktif Seçenekler:**
- Wait ve selector optimizasyonu: ${options.optimizeWaits ? 'EVET' : 'HAYIR'}
- Açıklayıcı yorumlar: ${options.addComments ? 'EVET' : 'HAYIR'}
- Page Object pattern: ${options.usePageObject ? 'EVET' : 'HAYIR'}

`;

  // Add specific instructions based on options
  if (options.optimizeWaits) {
    prompt += `**Wait Optimizasyonu Talimatları:**
- Hard-coded wait'leri explicit wait'lerle değiştir
- Brittle selector'ları data-testid veya daha güçlü alternatiflerle öner
- Race condition risklerini gider

`;
  }

  if (options.addComments) {
    prompt += `**Yorum Ekleme Talimatları:**
- Her önemli adıma açıklayıcı yorum ekle
- Wait stratejilerini açıkla
${isConversion ? '- Dönüştürme kararlarını açıkla\n' : ''}
`;
  }

  if (options.usePageObject) {
    prompt += `**Page Object Pattern Talimatları:**
- Selector'ları Page Object sınıfına taşı
- Kullanıcı eylemlerini temsil eden metodlar oluştur
- Test kodunu Page Object'i kullanacak şekilde refactor et
- Page Object sınıfını ve test kodunu ayrı bloklar halinde ver

`;
  }

  if (isConversion) {
    prompt += `**Framework Dönüştürme Talimatları:**
- ${sourceName} kodunu ${targetName}'e dönüştür
- Hedef framework'ün idiomlarını ve best practice'lerini uygula
- Async/await, promise handling vb. uygun şekilde kullan
- Framework-specific API'leri doğru şekilde kullan

`;
  }

  prompt += `## Analiz Edilecek Kod

\`\`\`
${code}
\`\`\`

Yukarıdaki kodu analiz et ve JSON formatında yanıt ver. İyileştirilmiş kodu "improved_code" alanında tek string olarak ver.`;

  return prompt;
}

/**
 * Build chat messages for OpenRouter API
 */
export function buildPrompt(
  code: string,
  sourceStack: FrameworkId,
  targetStack: TargetStackOption,
  options: TransformOptions
): ChatMessage[] {
  return [
    {
      role: 'system',
      content: SYSTEM_PROMPT,
    },
    {
      role: 'user',
      content: buildUserPrompt(code, sourceStack, targetStack, options),
    },
  ];
}

/**
 * Extract JSON from AI response (handles various formats)
 */
function extractJSON(content: string): string {
  // Strategy 1: Try to find JSON in code blocks
  const codeBlockMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlockMatch) {
    return codeBlockMatch[1].trim();
  }

  // Strategy 2: Find the outermost JSON object with balanced braces
  let braceCount = 0;
  let startIndex = -1;
  let endIndex = -1;

  for (let i = 0; i < content.length; i++) {
    if (content[i] === '{') {
      if (braceCount === 0) startIndex = i;
      braceCount++;
    } else if (content[i] === '}') {
      braceCount--;
      if (braceCount === 0 && startIndex !== -1) {
        endIndex = i;
        break;
      }
    }
  }

  if (startIndex !== -1 && endIndex !== -1) {
    return content.substring(startIndex, endIndex + 1);
  }

  // Strategy 3: Simple regex fallback
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return jsonMatch[0];
  }

  return content;
}

/**
 * Try to fix common JSON formatting issues
 */
function tryFixJSON(jsonString: string): string {
  let fixed = jsonString;

  // Remove trailing commas before } or ]
  fixed = fixed.replace(/,\s*([}\]])/g, '$1');

  // Fix unescaped newlines in strings (common AI mistake)
  fixed = fixed.replace(/:\s*"([^"]*)\n([^"]*)"(?=\s*[,}])/g, (match, p1, p2) => {
    return `: "${p1}\\n${p2}"`;
  });

  // Remove control characters
  fixed = fixed.replace(/[\x00-\x1F\x7F]/g, (char) => {
    if (char === '\n' || char === '\r' || char === '\t') return char;
    return '';
  });

  return fixed;
}

/**
 * Validate and normalize severity value
 */
function normalizeSeverity(severity: unknown): 'critical' | 'warning' | 'info' {
  if (typeof severity === 'string') {
    const lower = severity.toLowerCase();
    if (lower === 'critical' || lower === 'error' || lower === 'high') return 'critical';
    if (lower === 'warning' || lower === 'medium' || lower === 'warn') return 'warning';
  }
  return 'info';
}

/**
 * Parse AI response and normalize field names
 */
export function parseAIResponse(content: string): {
  analysis: Array<{
    severity: 'critical' | 'warning' | 'info';
    line: string;
    issue: string;
    suggestion: string;
  }>;
  improvedCode: string;
  warnings?: string[];
} {
  // Try multiple parsing strategies
  const strategies = [
    // Strategy 1: Direct parse
    () => JSON.parse(extractJSON(content)),
    // Strategy 2: Parse with JSON fixes
    () => JSON.parse(tryFixJSON(extractJSON(content))),
    // Strategy 3: Try to extract just the code if JSON completely fails
    () => extractFallbackResponse(content),
  ];

  let lastError: Error | null = null;

  for (const strategy of strategies) {
    try {
      const parsed = strategy();

      // Normalize the response
      const analysis = Array.isArray(parsed.analysis)
        ? parsed.analysis.map((item: Record<string, unknown>) => ({
            severity: normalizeSeverity(item.severity),
            line: String(item.line || item.lineNumber || '?'),
            issue: String(item.issue || item.problem || item.description || ''),
            suggestion: String(item.suggestion || item.fix || item.recommendation || ''),
          })).filter((item: { issue: string }) => item.issue)
        : [];

      const improvedCode = parsed.improved_code || parsed.improvedCode || parsed.code || '';
      const warnings = Array.isArray(parsed.warnings) ? parsed.warnings : [];

      return { analysis, improvedCode, warnings };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      continue;
    }
  }

  console.error('All parsing strategies failed:', lastError?.message);
  console.error('Content received:', content.substring(0, 500));
  throw new Error('Failed to parse AI response as JSON');
}

/**
 * Fallback: Extract code blocks if JSON parsing completely fails
 */
function extractFallbackResponse(content: string): {
  analysis: Array<Record<string, unknown>>;
  improved_code: string;
  warnings: string[];
} {
  // Try to find code in the response
  const codeMatch = content.match(/```[\w]*\s*([\s\S]*?)```/);
  const code = codeMatch ? codeMatch[1].trim() : '';

  if (!code) {
    throw new Error('No code block found in response');
  }

  return {
    analysis: [{
      severity: 'info',
      line: '-',
      issue: 'AI yanıtı JSON formatında değildi',
      suggestion: 'Kod iyileştirmesi yapıldı ancak detaylı analiz alınamadı',
    }],
    improved_code: code,
    warnings: ['AI yanıtı beklenen formatta değildi, sadece kod çıktısı alındı.'],
  };
}
