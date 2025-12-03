# Görev Listesi

**Özellik**: AI Test Automation Assistant
**Branch**: `1-ai-test-automation-assistant`
**Oluşturulma Tarihi**: 2025-12-03
**Toplam Görev**: 35

---

## Kullanıcı Hikayeleri Özeti

| ID | Hikaye | Öncelik | Görev Sayısı |
|----|--------|---------|--------------|
| US1 | Test Analizi ve İyileştirme | P1 (Kritik) | 8 |
| US2 | Framework Dönüştürme | P2 (Yüksek) | 3 |
| US3 | Page Object Pattern | P3 (Orta) | 2 |
| US4 | Kapsamlı İyileştirme | P4 (Düşük) | 2 |

---

## Faz 1: Proje Kurulumu (Setup)

**Amaç**: Temel proje altyapısını oluştur

### Görevler

- [x] T001 Next.js 14 projesi oluştur ve package.json dosyasını yapılandır
- [x] T002 [P] TypeScript konfigürasyonunu oluştur: tsconfig.json
- [x] T003 [P] Tailwind CSS kurulumu: tailwind.config.ts ve postcss.config.js
- [x] T004 [P] ESLint konfigürasyonu: .eslintrc.json
- [x] T005 [P] Environment şablonu oluştur: .env.example
- [x] T006 [P] Git ignore kuralları güncelle: .gitignore

**Paralel Çalıştırma**: T002, T003, T004, T005, T006 paralel çalışabilir (T001 tamamlandıktan sonra)

---

## Faz 2: Temel Altyapı (Foundational)

**Amaç**: Tüm kullanıcı hikayeleri için gerekli ortak altyapıyı oluştur

### Görevler

- [x] T007 TypeScript tip tanımlarını oluştur: src/types/index.ts
- [x] T008 [P] Framework sabitleri ve listelerini oluştur: src/lib/constants.ts
- [x] T009 [P] Zod validation şemalarını oluştur: src/lib/validation.ts
- [x] T010 OpenRouter API helper fonksiyonunu yaz: src/lib/openrouter.ts
- [x] T011 AI prompt şablonlarını oluştur: src/lib/prompts.ts
- [x] T012 [P] Session storage helper fonksiyonlarını yaz: src/lib/storage.ts
- [x] T013 API route handler oluştur: src/app/api/analyze-test/route.ts

**Bağımlılıklar**:
- T008, T009, T012: T007'ye bağlı (tipler gerekli)
- T011: T007 ve T008'e bağlı
- T013: T007, T009, T010, T011'e bağlı

**Paralel Çalıştırma**: T008, T009, T012 paralel çalışabilir (T007 tamamlandıktan sonra)

---

## Faz 3: US1 - Test Analizi ve İyileştirme (MVP)

**Kullanıcı Hikayesi**: QA mühendisi olarak, flaky davranış gösteren test kodumu analiz ettirmek ve iyileştirme önerileri almak istiyorum.

**Kabul Kriterleri**:
- Analiz 30 saniyede tamamlanıyor
- Her öneri satır numarası ve çözüm içeriyor
- İyileştirilmiş kod syntax olarak geçerli
- Tek tıkla kod kopyalama çalışıyor

### Görevler

- [x] T014 [P] [US1] Header bileşenini oluştur: src/components/Header.tsx
- [x] T015 [P] [US1] CodeInput textarea bileşenini oluştur: src/components/CodeInput.tsx
- [x] T016 [P] [US1] FrameworkSelect dropdown bileşenini oluştur: src/components/FrameworkSelect.tsx
- [x] T017 [P] [US1] OptionsPanel checkbox bileşenini oluştur: src/components/OptionsPanel.tsx
- [x] T018 [P] [US1] LoadingSpinner bileşenini oluştur: src/components/LoadingSpinner.tsx
- [x] T019 [US1] AnalysisResults liste bileşenini oluştur: src/components/AnalysisResults.tsx
- [x] T020 [US1] CodeOutput syntax-highlighted bileşenini oluştur: src/components/CodeOutput.tsx
- [x] T021 [US1] Global stiller ve Tailwind yapılandırması: src/app/globals.css
- [x] T022 [US1] Root layout dosyasını oluştur: src/app/layout.tsx
- [x] T023 [US1] Ana sayfa ile tüm bileşenleri entegre et: src/app/page.tsx

**Bağımlılıklar**:
- T019, T020: T007'ye bağlı (tipler)
- T023: T014-T022'ye bağlı (tüm bileşenler)

**Paralel Çalıştırma**: T014, T015, T016, T017, T018 paralel çalışabilir

**Bağımsız Test**: US1 tamamlandığında, kullanıcı test kodunu girip analiz sonuçları alabilmeli

---

## Faz 4: US2 - Framework Dönüştürme

**Kullanıcı Hikayesi**: QA mühendisi olarak, Selenium Java testlerimi Playwright TypeScript'e dönüştürmek istiyorum.

**Kabul Kriterleri**:
- Dönüştürülen kod aynı test mantığını koruyor
- Framework'e özgü idiomlar doğru uygulanıyor
- Yorumlar dönüştürme kararlarını açıklıyor

### Görevler

- [ ] T024 [US2] Framework dönüştürme prompt şablonlarını genişlet: src/lib/prompts.ts
- [ ] T025 [US2] Hedef framework seçim UI'ını iyileştir: src/components/FrameworkSelect.tsx
- [ ] T026 [US2] Dönüştürme sonuçlarında uyarıları göster: src/components/AnalysisResults.tsx

**Bağımlılıklar**: US1 tamamlanmış olmalı

**Bağımsız Test**: US2 tamamlandığında, farklı framework'ler arası dönüştürme yapılabilmeli

---

## Faz 5: US3 - Page Object Pattern

**Kullanıcı Hikayesi**: QA lideri olarak, legacy testleri Page Object pattern'a dönüştürmek istiyorum.

**Kabul Kriterleri**:
- Page Object sınıfı tüm selector'ları içeriyor
- Test kodu Page Object metodlarını kullanıyor
- İsimlendirme konvansiyonlara uygun

### Görevler

- [ ] T027 [US3] Page Object pattern prompt şablonlarını ekle: src/lib/prompts.ts
- [ ] T028 [US3] Page Object çıktısını ayrı blok olarak göster: src/components/CodeOutput.tsx

**Bağımlılıklar**: US1 tamamlanmış olmalı

**Bağımsız Test**: US3 tamamlandığında, Page Object seçeneği çalışıyor olmalı

---

## Faz 6: US4 - Kapsamlı İyileştirme

**Kullanıcı Hikayesi**: Geliştirici olarak, tüm seçenekleri aktif ederek maksimum iyileştirme almak istiyorum.

**Kabul Kriterleri**:
- Tüm seçenekler aynı anda çalışıyor
- Sonuçlar tutarlı ve kapsamlı

### Görevler

- [ ] T029 [US4] Kombine seçenekler için prompt optimizasyonu: src/lib/prompts.ts
- [ ] T030 [US4] Çoklu çıktı formatı desteği: src/components/CodeOutput.tsx

**Bağımlılıklar**: US1, US2, US3 tamamlanmış olmalı

**Bağımsız Test**: US4 tamamlandığında, tüm seçenekler birlikte çalışabilmeli

---

## Faz 7: Polish & Cross-Cutting

**Amaç**: Son rötuşlar, hata düzeltmeleri ve dokümantasyon

### Görevler

- [x] T031 Toast notification sistemini ekle: src/app/page.tsx
- [x] T032 [P] Hata mesajlarını Türkçeleştir ve iyileştir: src/lib/constants.ts
- [x] T033 [P] Responsive tasarımı optimize et: src/app/globals.css
- [x] T034 [P] Erişilebilirlik (a11y) iyileştirmeleri: src/components/*.tsx
- [x] T035 README.md dosyasını oluştur: README.md

**Paralel Çalıştırma**: T032, T033, T034 paralel çalışabilir

---

## Bağımlılık Grafiği

```
Faz 1: Setup
    T001 ──┬──> T002 (parallel)
           ├──> T003 (parallel)
           ├──> T004 (parallel)
           ├──> T005 (parallel)
           └──> T006 (parallel)

Faz 2: Foundational
    T007 ──┬──> T008 (parallel)
           ├──> T009 (parallel)
           └──> T012 (parallel)

    T007 + T008 ──> T011

    T007 + T009 + T010 + T011 ──> T013

Faz 3: US1 (MVP)
    T014, T015, T016, T017, T018 (parallel)
           │
           ├──> T019
           ├──> T020
           ├──> T021
           └──> T022
                  │
                  └──> T023

Faz 4-6: US2, US3, US4
    US1 ──> US2, US3 (parallel)
    US2 + US3 ──> US4

Faz 7: Polish
    US4 ──> T031, T032, T033, T034, T035
```

---

## Paralel Çalıştırma Örnekleri

### Faz 1 Paralel Gruplar
```bash
# Grup 1: Tek başına (önkoşul)
T001

# Grup 2: Paralel (T001 sonrası)
T002, T003, T004, T005, T006
```

### Faz 2 Paralel Gruplar
```bash
# Grup 1: Tek başına (önkoşul)
T007

# Grup 2: Paralel (T007 sonrası)
T008, T009, T012

# Grup 3: Sıralı
T010 -> T011 -> T013
```

### Faz 3 (US1) Paralel Gruplar
```bash
# Grup 1: Paralel
T014, T015, T016, T017, T018

# Grup 2: T007 bağımlı
T019, T020

# Grup 3: Sıralı
T021 -> T022 -> T023
```

---

## MVP Kapsamı

**Önerilen MVP**: Faz 1 + Faz 2 + Faz 3 (US1)

MVP tamamlandığında kullanıcı:
- Test kodunu girebilir
- Kaynak framework seçebilir
- "Aynı kalsın" hedef seçebilir
- Optimizasyon seçeneklerini işaretleyebilir
- Analiz sonuçlarını görebilir
- İyileştirilmiş kodu kopyalayabilir

**MVP Görev Sayısı**: 23 görev (T001-T023)

---

## Uygulama Stratejisi

### Artımlı Teslimat

1. **MVP (US1)**: Temel analiz işlevselliği
2. **İterasyon 2 (US2)**: Framework dönüştürme
3. **İterasyon 3 (US3)**: Page Object desteği
4. **İterasyon 4 (US4)**: Kapsamlı mod
5. **Final**: Polish ve dokümantasyon

### Her İterasyon Sonrası

- Fonksiyonel test
- Kod review
- Kullanıcı geri bildirimi
- Gerekirse düzeltme

---

## Format Doğrulaması

Tüm görevler kontrol listesi formatına uygun:
- ✅ Checkbox ile başlıyor (`- [ ]`)
- ✅ Task ID içeriyor (T001-T035)
- ✅ Paralel görevler [P] ile işaretli
- ✅ Kullanıcı hikayesi görevleri [USx] etiketli
- ✅ Her görev dosya yolu içeriyor
