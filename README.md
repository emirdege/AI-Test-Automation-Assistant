# AI Test Automation Assistant

Paste a UI test and get a review of its weak points, an improved version, or a conversion to another framework.

<img src="docs/screenshot.png" alt="AI Test Automation Assistant with an example result" width="760">

*A Selenium C# test converted to Playwright. The interface is in Turkish, and the output shown is sample data.*

I came to development from software testing, where fixed waits and fragile selectors were the usual reason for flaky tests. This tool looks for exactly those problems.

## What it does

- Finds hard-coded waits, fragile XPath or CSS selectors, missing assertions and race condition risks, each with a line number and severity.
- Converts between Selenium, Playwright, Cypress, TestCafe and WebDriverIO, 14 framework and language pairs in total.
- Can move selectors into Page Objects and add explanatory comments.
- Keeps the form in session storage, so a page refresh does not lose your code.

## How it works

1. The browser sends the code and options to `POST /api/analyze-test`, where a Zod schema validates them (up to 10,000 characters).
2. The server builds the prompt and calls OpenRouter with a 30 second timeout. The API key never reaches the browser.
3. Models do not always return clean JSON. The parser first tries it as is, then repairs common mistakes, and finally falls back to the code block alone.

Built with Next.js 14, TypeScript, Tailwind CSS, Zod, OpenRouter.

## Run it locally

You need Node.js 18.17 or newer and an [OpenRouter API key](https://openrouter.ai/keys).

```bash
git clone https://github.com/emirdege/AI-Test-Automation-Assistant.git
cd AI-Test-Automation-Assistant
npm install
cp .env.example .env.local
npm run dev
```

Add your key to `.env.local` before the last command, then open http://localhost:3000.

`MODEL_ID` is set to `openrouter/free`, which picks one of OpenRouter's free models. For steadier results, use any model ID from the [model list](https://openrouter.ai/models).

## Limits

- Generated tests are suggestions. The tool does not run them, so review and run them yourself.
- The [specs](specs/1-ai-test-automation-assistant) folder has the specification, data model and OpenAPI contract the project was built from.

<details>
<summary><b>Türkçe</b></summary>
<br>

UI test kodunu inceleyip sabit bekleme, kırılgan selector ve eksik doğrulama gibi sorunları satır numarasıyla gösterir. Kodu iyileştirir veya Selenium, Playwright, Cypress, TestCafe ve WebDriverIO arasında dönüştürür. Üretilen testler çalıştırılmaz, kullanmadan önce kontrol etmek gerekir.

</details>

## License

MIT
