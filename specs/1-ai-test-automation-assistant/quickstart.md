# Quickstart - Geliştirici Kılavuzu

**Özellik**: AI Test Automation Assistant
**Tarih**: 2025-12-03

---

## Hızlı Başlangıç

### Ön Gereksinimler

- Node.js 18.17 veya üzeri
- npm veya yarn
- OpenRouter API anahtarı ([openrouter.ai](https://openrouter.ai) adresinden ücretsiz alabilirsiniz)

### Kurulum

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Environment dosyasını oluştur
cp .env.example .env.local

# 3. API anahtarını ayarla (.env.local dosyasında)
OPENROUTER_API_KEY=your_api_key_here
MODEL_ID=google/gemma-3-27b-it:free

# 4. Geliştirme sunucusunu başlat
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışacak.

---

## Proje Yapısı

```
src/
├── app/
│   ├── page.tsx              # Ana sayfa (UI)
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Tailwind ve global stiller
│   └── api/
│       └── analyze-test/
│           └── route.ts      # POST /api/analyze-test endpoint
├── components/
│   ├── CodeInput.tsx         # Kod giriş textarea'sı
│   ├── FrameworkSelect.tsx   # Framework dropdown
│   ├── OptionsPanel.tsx      # Checkbox seçenekleri
│   ├── AnalysisResults.tsx   # Analiz sonuç listesi
│   ├── CodeOutput.tsx        # Syntax highlighted kod çıktısı
│   └── Header.tsx            # Sayfa başlığı
├── lib/
│   ├── openrouter.ts         # OpenRouter API helper
│   ├── prompts.ts            # AI prompt şablonları
│   ├── constants.ts          # Framework listesi vb.
│   └── storage.ts            # Session storage helpers
└── types/
    └── index.ts              # TypeScript tip tanımları
```

---

## Temel Dosyalar

### 1. OpenRouter Helper (`lib/openrouter.ts`)

```typescript
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function callOpenRouter(messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const modelId = process.env.MODEL_ID || 'google/gemma-3-27b-it:free';

  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY environment variable is not set');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    },
    body: JSON.stringify({
      model: modelId,
      messages,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error('OpenRouter API error:', response.status);
    throw new Error(`OpenRouter API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
```

### 2. API Route (`app/api/analyze-test/route.ts`)

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { callOpenRouter } from '@/lib/openrouter';
import { buildPrompt } from '@/lib/prompts';
import { TestAnalysisRequestSchema } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const result = TestAnalysisRequestSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation hatası', details: result.error.message },
        { status: 400 }
      );
    }

    const { code, sourceStack, targetStack, options } = result.data;

    // Build prompt and call AI
    const messages = buildPrompt(code, sourceStack, targetStack, options);
    const response = await callOpenRouter(messages);

    // Parse AI response
    const parsed = JSON.parse(response);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'AI servisi şu an kullanılamıyor' },
      { status: 500 }
    );
  }
}
```

---

## Environment Değişkenleri

| Değişken | Zorunlu | Açıklama | Örnek |
|----------|---------|----------|-------|
| `OPENROUTER_API_KEY` | Evet | OpenRouter API anahtarı | `sk-or-v1-xxxx` |
| `MODEL_ID` | Hayır | Kullanılacak AI modeli | `google/gemma-3-27b-it:free` |
| `NEXT_PUBLIC_APP_URL` | Hayır | Uygulama URL'i | `http://localhost:3000` |

### Model Seçenekleri

```bash
# Ücretsiz (varsayılan)
MODEL_ID=google/gemma-3-27b-it:free

# Claude modelleri (ücretli, daha kaliteli)
MODEL_ID=anthropic/claude-sonnet-4
MODEL_ID=anthropic/claude-sonnet-4-5-20250514

# Diğer seçenekler
MODEL_ID=openai/gpt-4-turbo
MODEL_ID=meta-llama/llama-3.1-70b-instruct
```

---

## Geliştirme Komutları

```bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Production sunucusu
npm start

# Lint kontrolü
npm run lint

# Type checking
npm run type-check
```

---

## API Kullanımı

### Endpoint

```
POST /api/analyze-test
Content-Type: application/json
```

### İstek Örneği

```json
{
  "code": "driver.FindElement(By.Id(\"login\")).Click();",
  "sourceStack": "selenium-csharp",
  "targetStack": "playwright-ts",
  "options": {
    "optimizeWaits": true,
    "addComments": true,
    "usePageObject": false
  }
}
```

### Yanıt Örneği

```json
{
  "analysis": [
    {
      "severity": "info",
      "line": "1",
      "issue": "By.Id selector kullanılmış",
      "suggestion": "data-testid attribute kullanmayı düşünün"
    }
  ],
  "improvedCode": "await page.click('[data-testid=\"login\"]');",
  "warnings": []
}
```

---

## Güvenlik Notları

1. **API anahtarını ASLA commit etmeyin**
   - `.env.local` dosyası `.gitignore`'da olmalı
   - Production'da environment variable olarak ayarlayın

2. **Client-side'da API anahtarı yok**
   - Tüm AI çağrıları server-side'da yapılır
   - `NEXT_PUBLIC_` prefix'i kullanılmaz

3. **Input sanitization**
   - Zod ile request validation
   - Kullanıcı kodu loglanmaz

---

## Sorun Giderme

### "OPENROUTER_API_KEY is not set" hatası

```bash
# .env.local dosyasını kontrol edin
cat .env.local

# Doğru formatta olmalı:
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### "Model not found" hatası

```bash
# MODEL_ID'yi kontrol edin
# Ücretsiz model için:
MODEL_ID=google/gemma-3-27b-it:free
```

### Timeout hatası

- Daha kısa test kodu deneyin (< 500 satır)
- Daha hızlı model seçin
- Ağ bağlantınızı kontrol edin

---

## Sonraki Adımlar

1. **Geliştirme ortamını kur** - Yukarıdaki adımları takip et
2. **API'yi test et** - Postman veya curl ile endpoint'i dene
3. **UI'ı geliştir** - Components klasöründeki bileşenleri tamamla
4. **Prompt'ları optimize et** - `lib/prompts.ts` dosyasını iyileştir
