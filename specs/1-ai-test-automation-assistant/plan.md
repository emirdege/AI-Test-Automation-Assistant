# Uygulama Planı

**Özellik**: AI Test Automation Assistant
**Branch**: `1-ai-test-automation-assistant`
**Tarih**: 2025-12-03
**Durum**: Planlama Tamamlandı

---

## Teknik Özet

### Seçilen Teknolojiler

| Katman | Teknoloji | Versiyon |
|--------|-----------|----------|
| Framework | Next.js (App Router) | 14+ |
| Dil | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.x |
| Validation | Zod | 3.x |
| AI Provider | OpenRouter | - |
| Syntax Highlighting | react-syntax-highlighter | 15.x |
| Icons | Lucide React | latest |
| Toast | react-hot-toast | 2.x |

### Mimari Diyagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │ CodeInput   │  │ Framework   │  │ OptionsPanel            │ │
│  │ Component   │  │ Select      │  │ (checkboxes)            │ │
│  └──────┬──────┘  └──────┬──────┘  └───────────┬─────────────┘ │
│         │                │                      │                │
│         └────────────────┼──────────────────────┘                │
│                          ▼                                       │
│                 ┌─────────────────┐                              │
│                 │   Main Page     │                              │
│                 │   (page.tsx)    │                              │
│                 └────────┬────────┘                              │
│                          │                                       │
│  ┌───────────────────────┼───────────────────────────────────┐  │
│  │                       ▼                                    │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │              AnalysisResults                         │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │              CodeOutput (with copy)                  │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ POST /api/analyze-test
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         SERVER (Next.js)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                  API Route Handler                       │    │
│  │               (app/api/analyze-test/route.ts)            │    │
│  └──────────────────────────┬──────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                  OpenRouter Helper                       │    │
│  │                   (lib/openrouter.ts)                    │    │
│  └──────────────────────────┬──────────────────────────────┘    │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                               │ HTTPS
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    OpenRouter API                                │
│              (openrouter.ai/api/v1/chat/completions)            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   Gemma 3 27B / Claude Sonnet / GPT-4 / etc.                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Uygulama Fazları

### Faz 1: Proje Altyapısı

**Amaç**: Temel proje yapısını oluştur

**Görevler**:
1. Next.js 14 projesi oluştur (App Router)
2. TypeScript konfigürasyonu
3. Tailwind CSS kurulumu
4. ESLint ve Prettier konfigürasyonu
5. Dizin yapısını oluştur
6. Environment değişkenleri şablonu

**Çıktılar**:
- `package.json` - Bağımlılıklar
- `tsconfig.json` - TypeScript config
- `tailwind.config.ts` - Tailwind config
- `.env.example` - Environment template
- `.gitignore` - Git ignore rules

---

### Faz 2: Tip Tanımları ve Sabitler

**Amaç**: TypeScript tiplerini ve sabit verileri tanımla

**Görevler**:
1. Request/Response tiplerini oluştur
2. Framework tiplerini tanımla
3. Zod validation şemalarını yaz
4. Sabit verileri (framework listesi) oluştur

**Çıktılar**:
- `src/types/index.ts` - Tüm tipler
- `src/lib/constants.ts` - Sabitler
- `src/lib/validation.ts` - Zod şemaları

---

### Faz 3: OpenRouter Entegrasyonu

**Amaç**: AI servisini entegre et

**Görevler**:
1. OpenRouter helper fonksiyonunu yaz
2. Prompt şablonlarını oluştur
3. Hata yönetimi ekle
4. Timeout mekanizması

**Çıktılar**:
- `src/lib/openrouter.ts` - API helper
- `src/lib/prompts.ts` - Prompt templates

---

### Faz 4: API Route

**Amaç**: Backend endpoint'i oluştur

**Görevler**:
1. POST route handler yaz
2. Request validation ekle
3. AI response parsing
4. Error handling
5. Logging (API key hariç)

**Çıktılar**:
- `src/app/api/analyze-test/route.ts`

---

### Faz 5: UI Bileşenleri

**Amaç**: Kullanıcı arayüzü bileşenlerini oluştur

**Görevler**:
1. Header bileşeni
2. CodeInput (textarea)
3. FrameworkSelect (dropdown)
4. OptionsPanel (checkboxes)
5. AnalysisResults (liste)
6. CodeOutput (syntax highlighted)
7. Loading states
8. Error states
9. Toast notifications

**Çıktılar**:
- `src/components/*.tsx`

---

### Faz 6: Ana Sayfa

**Amaç**: Tüm bileşenleri bir araya getir

**Görevler**:
1. Layout tasarımı
2. State yönetimi (useState/useReducer)
3. Form submission
4. API çağrısı
5. Sonuç gösterimi
6. Session persistence
7. Responsive tasarım

**Çıktılar**:
- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`

---

### Faz 7: Test ve Doküman

**Amaç**: Kalite güvence ve dokümantasyon

**Görevler**:
1. API endpoint testi
2. UI manuel testi
3. README yazımı
4. .env.example güncelleme
5. Error senaryoları testi

**Çıktılar**:
- `README.md`
- `.env.example`

---

## Dosya Oluşturma Sırası

```
1.  package.json
2.  tsconfig.json
3.  tailwind.config.ts
4.  postcss.config.js
5.  .env.example
6.  .gitignore
7.  src/types/index.ts
8.  src/lib/constants.ts
9.  src/lib/validation.ts
10. src/lib/openrouter.ts
11. src/lib/prompts.ts
12. src/lib/storage.ts
13. src/app/api/analyze-test/route.ts
14. src/components/Header.tsx
15. src/components/CodeInput.tsx
16. src/components/FrameworkSelect.tsx
17. src/components/OptionsPanel.tsx
18. src/components/AnalysisResults.tsx
19. src/components/CodeOutput.tsx
20. src/components/LoadingSpinner.tsx
21. src/app/globals.css
22. src/app/layout.tsx
23. src/app/page.tsx
24. README.md
```

---

## Bağımlılıklar (package.json)

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "zod": "^3.22.0",
    "react-syntax-highlighter": "^15.5.0",
    "lucide-react": "^0.300.0",
    "react-hot-toast": "^2.4.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/node": "^20.10.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.56.0",
    "eslint-config-next": "^14.0.0"
  }
}
```

---

## Kritik Güvenlik Kontrolleri

### Zorunlu Kurallar

1. ✅ `OPENROUTER_API_KEY` sadece server-side'da kullanılacak
2. ✅ `.env.local` git'e commit edilmeyecek
3. ✅ API anahtarı hata mesajlarında gösterilmeyecek
4. ✅ Kullanıcı kodu loglanmayacak
5. ✅ Client-side'a credential sızmayacak

### Doğrulama Adımları

```bash
# .gitignore kontrolü
grep ".env" .gitignore

# Client bundle kontrolü (build sonrası)
grep -r "OPENROUTER" .next/static

# Environment variable kontrolü
grep "NEXT_PUBLIC_.*KEY" .env*
```

---

## Başarı Kriterleri Kontrolü

| Kriter | Nasıl Test Edilir |
|--------|-------------------|
| < 30s analiz | Chrome DevTools Network tab |
| %95 başarı | 20 farklı test kodu dene |
| Syntax valid | Çıktıyı IDE'de kontrol et |
| Tek tık kopyalama | Copy button'a tıkla |
| Responsive | Mobile viewport'ta test et |

---

## Risk Azaltma Planı

| Risk | Önlem |
|------|-------|
| AI yanlış kod üretir | "Kodu incelemeniz önerilir" disclaimer ekle |
| API timeout | 30s sonra kullanıcıya bilgi ver, retry butonu |
| Rate limiting | Debounce + loading state |
| Büyük dosya | 10K karakter limiti, kullanıcıya uyarı |

---

## Sonraki Adım

Bu plan onaylandıktan sonra `/speckit.tasks` komutu ile detaylı görev listesi oluşturulacak.

---

## İlgili Dokümanlar

- [spec.md](./spec.md) - Özellik spesifikasyonu
- [research.md](./research.md) - Araştırma ve teknik kararlar
- [data-model.md](./data-model.md) - Veri modeli
- [contracts/openapi.yaml](./contracts/openapi.yaml) - API kontratı
- [quickstart.md](./quickstart.md) - Geliştirici kılavuzu
