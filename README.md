# AI Test Automation Assistant

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**[Türkçe](#türkçe) | [English](#english)**

</div>

---

# Türkçe

UI test kodlarınızı AI ile analiz edin, iyileştirin ve farklı framework'lere dönüştürün.

## Özellikler

- **Test Analizi**: Flaky test'leri, anti-pattern'ları ve iyileştirme fırsatlarını tespit eder
- **Wait Optimizasyonu**: Hard-coded wait'leri explicit wait'lerle değiştirir
- **Framework Dönüştürme**: Selenium, Playwright, Cypress, TestCafe, WebDriverIO arasında dönüştürme
- **Page Object Pattern**: Testleri Page Object pattern'a otomatik refactor eder
- **Yorum Ekleme**: Koda açıklayıcı yorumlar ekler

## Desteklenen Framework'ler

| Framework | Diller |
|-----------|--------|
| Selenium | C#, Java, Python, JavaScript |
| Playwright | TypeScript, JavaScript, Python, C# |
| Cypress | JavaScript, TypeScript |
| TestCafe | JavaScript, TypeScript |
| WebDriverIO | JavaScript, TypeScript |

## Kurulum

### Gereksinimler

- Node.js 18.17 veya üzeri
- npm veya yarn
- OpenRouter API anahtarı (ücretsiz)

### Adım 1: Projeyi Klonla

```bash
git clone https://github.com/emirdege/AI-Test-Automation-Assistant.git
cd AI-Test-Automation-Assistant
```

### Adım 2: Bağımlılıkları Yükle

```bash
npm install
```

### Adım 3: OpenRouter API Anahtarı Al (ÜCRETSİZ)

1. **OpenRouter'a git**: [https://openrouter.ai](https://openrouter.ai)

2. **Hesap oluştur**: Sağ üstten "Sign In" butonuna tıkla ve Google/GitHub ile giriş yap

3. **API Keys sayfasına git**: [https://openrouter.ai/keys](https://openrouter.ai/keys)

4. **Yeni anahtar oluştur**: "Create Key" butonuna tıkla

5. **Anahtarı kopyala**: Oluşturulan `sk-or-v1-...` ile başlayan anahtarı kopyala

> **Not**: OpenRouter ücretsiz modeller sunuyor. Kredi kartı gerekmez!

### Adım 4: Environment Dosyasını Ayarla

```bash
# .env.example dosyasını .env.local olarak kopyala
cp .env.example .env.local
```

`.env.local` dosyasını aç ve API anahtarını yapıştır:

```env
# OpenRouter API anahtarı (zorunlu)
OPENROUTER_API_KEY=sk-or-v1-buraya-kendi-anahtarini-yapistir

# AI Model (opsiyonel - varsayılan ücretsiz model kullanılır)
MODEL_ID=x-ai/grok-4.1-fast:free

# Uygulama URL (opsiyonel)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Adım 5: Uygulamayı Başlat

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini aç.

## Ücretsiz Model Seçenekleri

```env
# xAI Grok 4.1 (önerilen - hızlı ve güçlü)
MODEL_ID=x-ai/grok-4.1-fast:free

# Amazon Nova 2 Lite
MODEL_ID=amazon/nova-2-lite-v1:free

# Arcee Trinity Mini
MODEL_ID=arcee-ai/trinity-mini:free

# AllenAI Olmo 3
MODEL_ID=allenai/olmo-3-32b-think:free
```

## Kullanım

1. **Kod Gir**: Test kodunuzu textarea'ya yapıştırın
2. **Framework Seç**: Kaynak ve hedef framework'ü seçin
3. **Seçenekleri Belirle**: İstediğiniz dönüştürme seçeneklerini işaretleyin
4. **Analiz Et**: "Analiz Et ve Dönüştür" butonuna tıklayın
5. **Sonuçları İncele**: Analiz sonuçlarını ve iyileştirilmiş kodu gözden geçirin
6. **Kopyala**: İyileştirilmiş kodu tek tıkla kopyalayın

## Örnek Test Kodu

Uygulamayı test etmek için bu örnek kodu kullanabilirsiniz:

```csharp
[Test]
public void LoginTest()
{
    driver.Navigate().GoToUrl("https://example.com/login");
    Thread.Sleep(3000);

    driver.FindElement(By.XPath("/html/body/div[1]/div[2]/form/input[1]")).SendKeys("testuser");
    driver.FindElement(By.XPath("/html/body/div[1]/div[2]/form/input[2]")).SendKeys("password123");
    Thread.Sleep(1000);

    driver.FindElement(By.XPath("/html/body/div[1]/div[2]/form/button")).Click();
    Thread.Sleep(5000);

    var welcomeText = driver.FindElement(By.XPath("/html/body/div[1]/div[3]/span")).Text;
    Assert.IsTrue(welcomeText.Contains("Welcome"));
}
```

Bu kodda bilerek bırakılan sorunlar:
- `Thread.Sleep` (hard-coded beklemeler)
- Kırılgan XPath selector'lar
- Yetersiz assertion'lar

## Güvenlik

- API anahtarları sadece sunucu tarafında kullanılır
- `.env.local` dosyası git'e commit edilmez
- Kullanıcı kodu kalıcı olarak saklanmaz

> **UYARI**: `.env.local` dosyasını asla git'e commit etmeyin!

## Sınırlamalar

- Maksimum kod uzunluğu: 10.000 karakter
- Analiz süresi: Maksimum 30 saniye
- AI sonuçları %100 doğru olmayabilir - her zaman gözden geçirin

---

# English

Analyze, improve, and transform your UI test code with AI.

## Features

- **Test Analysis**: Detects flaky tests, anti-patterns, and improvement opportunities
- **Wait Optimization**: Replaces hard-coded waits with explicit waits
- **Framework Conversion**: Convert between Selenium, Playwright, Cypress, TestCafe, WebDriverIO
- **Page Object Pattern**: Automatically refactor tests to Page Object pattern
- **Add Comments**: Adds explanatory comments to code

## Supported Frameworks

| Framework | Languages |
|-----------|-----------|
| Selenium | C#, Java, Python, JavaScript |
| Playwright | TypeScript, JavaScript, Python, C# |
| Cypress | JavaScript, TypeScript |
| TestCafe | JavaScript, TypeScript |
| WebDriverIO | JavaScript, TypeScript |

## Installation

### Requirements

- Node.js 18.17 or higher
- npm or yarn
- OpenRouter API key (free)

### Step 1: Clone the Project

```bash
git clone https://github.com/emirdege/AI-Test-Automation-Assistant.git
cd AI-Test-Automation-Assistant
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Get OpenRouter API Key (FREE)

1. **Go to OpenRouter**: [https://openrouter.ai](https://openrouter.ai)

2. **Create an account**: Click "Sign In" button on the top right and sign in with Google/GitHub

3. **Go to API Keys page**: [https://openrouter.ai/keys](https://openrouter.ai/keys)

4. **Create a new key**: Click "Create Key" button

5. **Copy the key**: Copy the generated key starting with `sk-or-v1-...`

> **Note**: OpenRouter offers free models. No credit card required!

### Step 4: Configure Environment File

```bash
# Copy .env.example to .env.local
cp .env.example .env.local
```

Open `.env.local` and paste your API key:

```env
# OpenRouter API key (required)
OPENROUTER_API_KEY=sk-or-v1-paste-your-key-here

# AI Model (optional - defaults to free model)
MODEL_ID=x-ai/grok-4.1-fast:free

# Application URL (optional)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 5: Start the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Free Model Options

```env
# xAI Grok 4.1 (recommended - fast and powerful)
MODEL_ID=x-ai/grok-4.1-fast:free

# Amazon Nova 2 Lite
MODEL_ID=amazon/nova-2-lite-v1:free

# Arcee Trinity Mini
MODEL_ID=arcee-ai/trinity-mini:free

# AllenAI Olmo 3
MODEL_ID=allenai/olmo-3-32b-think:free
```

## Usage

1. **Enter Code**: Paste your test code into the textarea
2. **Select Framework**: Choose source and target frameworks
3. **Set Options**: Check desired transformation options
4. **Analyze**: Click "Analyze and Transform" button
5. **Review Results**: Review analysis results and improved code
6. **Copy**: Copy improved code with one click

## Example Test Code

You can use this example code to test the application:

```csharp
[Test]
public void LoginTest()
{
    driver.Navigate().GoToUrl("https://example.com/login");
    Thread.Sleep(3000);

    driver.FindElement(By.XPath("/html/body/div[1]/div[2]/form/input[1]")).SendKeys("testuser");
    driver.FindElement(By.XPath("/html/body/div[1]/div[2]/form/input[2]")).SendKeys("password123");
    Thread.Sleep(1000);

    driver.FindElement(By.XPath("/html/body/div[1]/div[2]/form/button")).Click();
    Thread.Sleep(5000);

    var welcomeText = driver.FindElement(By.XPath("/html/body/div[1]/div[3]/span")).Text;
    Assert.IsTrue(welcomeText.Contains("Welcome"));
}
```

Issues intentionally left in this code:
- `Thread.Sleep` (hard-coded waits)
- Fragile XPath selectors
- Insufficient assertions

## Security

- API keys are only used server-side
- `.env.local` file is not committed to git
- User code is not stored permanently

> **WARNING**: Never commit `.env.local` file to git!

## Limitations

- Maximum code length: 10,000 characters
- Analysis timeout: 30 seconds maximum
- AI results may not be 100% accurate - always review

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── analyze-test/
│           └── route.ts      # API endpoint
├── components/
│   ├── Header.tsx            # Page header
│   ├── CodeInput.tsx         # Code input area
│   ├── FrameworkSelect.tsx   # Framework selector
│   ├── OptionsPanel.tsx      # Options panel
│   ├── AnalysisResults.tsx   # Analysis results
│   ├── CodeOutput.tsx        # Code output
│   └── LoadingSpinner.tsx    # Loading indicator
├── lib/
│   ├── openrouter.ts         # OpenRouter API
│   ├── prompts.ts            # AI prompts
│   ├── constants.ts          # Constants
│   ├── validation.ts         # Zod schemas
│   └── storage.ts            # Session storage
└── types/
    └── index.ts              # TypeScript types
```

## Technologies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenRouter API
- **Validation**: Zod
- **Icons**: Lucide React
- **Syntax Highlighting**: react-syntax-highlighter

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT

## Contact

For questions or suggestions, please open an issue.
