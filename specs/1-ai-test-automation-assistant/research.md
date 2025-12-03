# Araştırma ve Teknik Kararlar

**Özellik**: AI Test Automation Assistant
**Tarih**: 2025-12-03
**Durum**: Tamamlandı

---

## 1. AI Model Seçimi (OpenRouter)

### Karar
**Google Gemma 3 27B IT (Ücretsiz)** varsayılan model olarak kullanılacak, isteğe bağlı olarak **Claude Sonnet 4** veya diğer modellere geçiş yapılabilecek.

### Gerekçe
- OpenRouter üzerinden ücretsiz erişim (`google/gemma-3-27b-it:free`)
- Kod analizi ve dönüştürme için yeterli yetenek
- Kullanıcının kendi API anahtarıyla premium modellere geçebilmesi
- Claude modelleri için `anthropic/claude-sonnet-4` veya `anthropic/claude-sonnet-4-5-20250514` kullanılabilir

### Değerlendirilen Alternatifler
| Model | Avantaj | Dezavantaj |
|-------|---------|------------|
| GPT-4 | Güçlü kod anlama | Daha yüksek maliyet |
| Claude Sonnet | Mükemmel analiz | Ücretli |
| Gemma 3 27B | Ücretsiz, iyi performans | Bazı edge case'lerde sınırlı |
| Llama 3.1 | Açık kaynak | Kod için optimize değil |

---

## 2. Framework ve Teknoloji Stack

### Karar
- **Frontend Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Dil**: TypeScript
- **API**: Next.js Route Handlers (Server-side)

### Gerekçe
- Next.js App Router modern ve performanslı
- Server Components ile güvenli API çağrıları
- Tailwind CSS hızlı ve responsive UI geliştirme
- TypeScript tip güvenliği ve geliştirici deneyimi

### Proje Yapısı
```
src/
├── app/
│   ├── page.tsx              # Ana sayfa
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global stiller
│   └── api/
│       └── analyze-test/
│           └── route.ts      # API endpoint
├── components/
│   ├── CodeInput.tsx         # Kod giriş alanı
│   ├── FrameworkSelect.tsx   # Framework seçici
│   ├── OptionsPanel.tsx      # Seçenekler paneli
│   ├── AnalysisResults.tsx   # Analiz sonuçları
│   ├── CodeOutput.tsx        # Çıktı kod bloğu
│   └── Header.tsx            # Başlık
├── lib/
│   ├── openrouter.ts         # OpenRouter API helper
│   └── prompts.ts            # AI prompt şablonları
└── types/
    └── index.ts              # TypeScript tipleri
```

---

## 3. OpenRouter Entegrasyonu

### Karar
Server-side API route üzerinden OpenRouter Chat Completions API kullanılacak.

### API Endpoint
```
POST https://openrouter.ai/api/v1/chat/completions
```

### İstek Formatı
```typescript
{
  model: process.env.MODEL_ID,
  messages: [
    { role: "system", content: "Expert test automation engineer..." },
    { role: "user", content: "Analyze this test code..." }
  ],
  response_format: { type: "json_object" }
}
```

### Güvenlik Önlemleri
- API anahtarı sadece server-side'da
- `OPENROUTER_API_KEY` environment variable
- Client-side'a hiçbir credential sızmaması
- Rate limiting (opsiyonel)

---

## 4. Prompt Engineering Stratejisi

### Karar
Yapılandırılmış system prompt ile JSON response formatı kullanılacak.

### System Prompt Yapısı
```
Sen uzman bir UI test otomasyon mühendisisin. Görevin:
1. Test kodunu analiz etmek
2. Anti-pattern'ları tespit etmek
3. İyileştirme önerileri sunmak
4. İstenirse kodu dönüştürmek

Yanıtını şu JSON formatında ver:
{
  "analysis": [
    {
      "severity": "critical|warning|info",
      "line": "satır numarası veya aralık",
      "issue": "tespit edilen sorun",
      "suggestion": "önerilen çözüm"
    }
  ],
  "improved_code": "iyileştirilmiş/dönüştürülmüş kod"
}
```

### User Prompt Şablonu
```
Kaynak Framework: {sourceStack}
Hedef Framework: {targetStack}
Seçenekler:
- Wait optimizasyonu: {optimizeWaits}
- Yorum ekleme: {addComments}
- Page Object pattern: {usePageObject}

Test Kodu:
```{language}
{code}
```
```

---

## 5. UI/UX Tasarım Kararları

### Karar
Modern, profesyonel ve kullanıcı dostu arayüz.

### Renk Paleti
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Background**: Slate (#0F172A dark, #F8FAFC light)

### Layout
- Tek sayfa uygulaması (SPA-like)
- Responsive tasarım (mobile-first)
- Split view (input/output) büyük ekranlarda
- Stacked view küçük ekranlarda

### Önemli UI Bileşenleri
1. **Monaco Editor benzeri textarea** - Kod girişi için
2. **Syntax highlighting** - Prism.js veya highlight.js
3. **Copy to clipboard** - Tek tıkla kopyalama
4. **Loading state** - Skeleton veya spinner
5. **Toast notifications** - Başarı/hata mesajları

---

## 6. Hata Yönetimi Stratejisi

### Karar
Katmanlı hata yönetimi ile kullanıcı dostu mesajlar.

### Hata Kategorileri
| Kategori | Örnek | Kullanıcı Mesajı |
|----------|-------|------------------|
| Input Validation | Boş kod | "Lütfen analiz edilecek kodu girin" |
| API Error | OpenRouter down | "AI servisi şu an kullanılamıyor, lütfen tekrar deneyin" |
| Timeout | 30s aşımı | "Analiz zaman aşımına uğradı, daha kısa kod deneyin" |
| Parse Error | Geçersiz JSON | "Analiz sonuçları işlenemedi, tekrar deneyin" |

### Server-side Logging
- Hata detayları sadece server loglarında
- API anahtarları ASLA loglanmayacak
- Request ID ile izlenebilirlik

---

## 7. Desteklenen Framework Listesi

### Karar
Aşağıdaki framework'ler desteklenecek:

```typescript
const SUPPORTED_FRAMEWORKS = [
  { id: 'selenium-csharp', name: 'Selenium C#', category: 'Selenium' },
  { id: 'selenium-java', name: 'Selenium Java', category: 'Selenium' },
  { id: 'selenium-python', name: 'Selenium Python', category: 'Selenium' },
  { id: 'selenium-js', name: 'Selenium JavaScript', category: 'Selenium' },
  { id: 'playwright-ts', name: 'Playwright TypeScript', category: 'Playwright' },
  { id: 'playwright-js', name: 'Playwright JavaScript', category: 'Playwright' },
  { id: 'playwright-python', name: 'Playwright Python', category: 'Playwright' },
  { id: 'playwright-csharp', name: 'Playwright C#', category: 'Playwright' },
  { id: 'cypress-js', name: 'Cypress JavaScript', category: 'Cypress' },
  { id: 'cypress-ts', name: 'Cypress TypeScript', category: 'Cypress' },
  { id: 'testcafe-js', name: 'TestCafe JavaScript', category: 'TestCafe' },
  { id: 'testcafe-ts', name: 'TestCafe TypeScript', category: 'TestCafe' },
  { id: 'webdriverio-js', name: 'WebDriverIO JavaScript', category: 'WebDriverIO' },
  { id: 'webdriverio-ts', name: 'WebDriverIO TypeScript', category: 'WebDriverIO' },
] as const;
```

---

## 8. Performance Optimizasyonları

### Karar
- Streaming response (opsiyonel, Phase 2)
- Request debouncing
- Optimistic UI updates

### Timeout Stratejisi
- API timeout: 30 saniye
- Client-side feedback: Her 5 saniyede progress indicator
- Retry mekanizması: 1 otomatik retry, sonra kullanıcıya bilgi

---

## 9. Sonraki Adımlar (Resolved)

Tüm teknik kararlar alındı. Aşağıdaki araştırma soruları çözüldü:

| Soru | Çözüm |
|------|-------|
| Hangi AI model? | Gemma 3 27B (ücretsiz), Claude opsiyonel |
| Syntax highlighting? | Prism.js veya react-syntax-highlighter |
| State management? | React hooks (useState, useReducer) yeterli |
| Form validation? | Zod + react-hook-form |
| Toast notifications? | react-hot-toast veya sonner |

---

## Referanslar

- [OpenRouter API Docs](https://openrouter.ai/docs)
- [Next.js 14 App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Prism.js](https://prismjs.com/)
