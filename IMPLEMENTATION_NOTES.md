# AutoHeal Locator NPM Package Implementation

## Overview
This document describes the implementation of the `@sdetsanjay/autoheal-locator` npm package in this Selenium WebDriver TypeScript project.

## Package Information
- **Package Name**: `@sdetsanjay/autoheal-locator`
- **Version**: 1.0.1
- **NPM URL**: https://www.npmjs.com/package/@sdetsanjay/autoheal-locator
- **GitHub**: https://github.com/SanjayPG/autoheal-locator-js
- **Author**: Sanjay Gorai <spgorai@gmail.com>

## What is AutoHeal Locator?
AutoHeal Locator is an AI-powered test automation framework that automatically heals broken element locators when UI changes occur. It supports both Playwright and Selenium WebDriver, using intelligent DOM analysis, visual recognition, and smart fallback strategies.

### Key Features
- **AI-Powered Healing**: Uses Google Gemini, OpenAI, Anthropic Claude, DeepSeek, Grok, or Groq
- **Multiple Strategies**: SMART_SEQUENTIAL, DOM_ONLY, VISUAL_FIRST, PARALLEL
- **Intelligent Caching**: Persistent file-based and memory LRU caching
- **Comprehensive Reporting**: HTML and JSON reports with metrics
- **Auto-Detection**: Automatically detects selector types (ID, CSS, XPath)

## Implementation Steps

### 1. Package Installation
The project uses `@sdetsanjay/autoheal-locator@^1.0.1` from npm:

```json
"dependencies": {
  "@sdetsanjay/autoheal-locator": "^1.0.1"
}
```

Install all dependencies:
```bash
npm install
```

### 2. AutoHealHelper Setup
The `helpers/AutoHealHelper.ts` provides a singleton wrapper:

```typescript
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';

static getAutoHeal(driver: WebDriver): AutoHealLocator {
  if (!this.instance) {
    this.instance = AutoHealLocator.builder()
      .withSeleniumDriver(driver)
      .withAIProvider('gemini')
      .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
      .build();
  }
  return this.instance;
}
```

### 3. Environment Configuration
Create a `.env` file with your API key:

```env
GEMINI_API_KEY=your_api_key_here
AUTOHEAL_AI_PROVIDER=GOOGLE_GEMINI
AUTOHEAL_EXECUTION_STRATEGY=SMART_SEQUENTIAL
```

**Note**: The `dotenv` package (v16.3.1) is already included in dependencies and will be installed automatically with `npm install`.

### 4. Page Object Integration
Page objects use AutoHeal to find elements:

```typescript
import { AutoHealHelper } from '../helpers/AutoHealHelper';

export class LoginPage {
  private autoHeal: any;

  constructor(driver: WebDriver) {
    this.autoHeal = AutoHealHelper.getAutoHeal(driver);
  }

  async getUsernameInput(): Promise<WebElement> {
    return await this.autoHeal.findElement('user-name', 'Username input field');
  }
}
```

## Project Structure

```
autoheal-selenium-demo-ts/
├── helpers/
│   └── AutoHealHelper.ts          # Singleton wrapper for AutoHealLocator
├── pages/
│   ├── LoginPage.ts               # Login page object with AutoHeal
│   └── InventoryPage.ts           # Inventory page object with AutoHeal
├── tests/
│   └── login.spec.ts              # Test suite with AutoHeal integration
├── .env                           # Environment configuration (API keys)
├── .env.example                   # Environment template
├── package.json                   # npm configuration with @sdetsanjay/autoheal-locator
├── tsconfig.json                  # TypeScript configuration
├── README.md                      # Complete documentation
└── IMPLEMENTATION_NOTES.md        # This file
```

## How It Works

### AutoHealHelper (Singleton Pattern)
The `AutoHealHelper.ts` provides a singleton instance of AutoHealLocator:

```typescript
static getAutoHeal(driver: WebDriver): AutoHealLocator {
  if (!this.instance) {
    this.instance = AutoHealLocator.builder()
      .withSeleniumDriver(driver)
      .withAIProvider('gemini')
      .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
      .build();
  }
  return this.instance;
}
```

### Page Objects
Page objects use the AutoHeal instance to find elements:

```typescript
async getUsernameInput(): Promise<WebElement> {
  return await this.autoHeal.findElement('user-name', 'Username input field');
}
```

### Healing Flow
1. **Try Original Selector** → Return if found
2. **Check Cache** → Use cached fix if available
3. **AI Healing (DOM)** → Analyze HTML structure
4. **AI Healing (Visual)** → Analyze screenshot (if strategy allows)
5. **Cache Result** → Store for future use
6. **Return Element** → Selenium WebElement

## Configuration

### AI Provider Setup
Before running tests, you need to configure an AI provider:

1. Get a free API key from Google AI Studio: https://makersuite.google.com/app/apikey
2. Add to `.env` file:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

### Supported AI Providers

| Provider | Models | Get API Key |
|----------|--------|-------------|
| **Google Gemini** (Recommended) | Gemini 1.5 Flash, Pro | [Get Key](https://makersuite.google.com/app/apikey) |
| **OpenAI** | GPT-4, GPT-3.5 | [Get Key](https://platform.openai.com/api-keys) |
| **Anthropic Claude** | Claude 3 Opus, Sonnet, Haiku | [Get Key](https://console.anthropic.com/) |
| **DeepSeek** | DeepSeek V2, V3 | [Get Key](https://platform.deepseek.com/) |
| **Grok** | Grok-2, Grok-beta | [Get Key](https://console.x.ai/) |
| **Groq** | LLaMA, Mixtral | [Get Key](https://console.groq.com/) |

**Environment Variable Names:**
```env
# Choose one based on your provider
GEMINI_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
CLAUDE_API_KEY=your_key_here
DEEPSEEK_API_KEY=your_key_here
GROK_API_KEY=your_key_here
GROQ_API_KEY=your_key_here
```

### Healing Strategies
- **SMART_SEQUENTIAL** (Default): Original → Cache → DOM → Visual
- **DOM_ONLY**: Original → Cache → DOM (faster, cheaper)
- **VISUAL_FIRST**: Original → Cache → Visual → DOM (most accurate)
- **PARALLEL**: DOM + Visual simultaneously (fastest healing)

## Running Tests

### Prerequisites
1. Node.js 16 or higher
2. Google Gemini API key configured in `.env`
3. Chrome browser installed

### Commands
```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run single test file
npm run test:single

# Verify TypeScript compilation
npx tsc --noEmit
```

## Reports and Metrics

After running tests, AutoHeal generates comprehensive reports:

### HTML Report
- Location: `autoheal-reports/AutoHeal_*_Report.html`
- Features:
  - Summary statistics
  - Detailed selector table
  - AI reasoning and token usage
  - Performance metrics
  - Cost tracking

### JSON Report
- Location: `autoheal-reports/AutoHeal_*_Report.json`
- Machine-readable format for CI/CD integration

### Cache Files
- Location: `autoheal-cache/selectors.json`
- Persistent storage of healed selectors
- Reduces AI costs on subsequent runs

## Testing AutoHeal

To see AI healing in action, intentionally break a selector:

```typescript
// In pages/LoginPage.ts
async getUsernameInput(): Promise<WebElement> {
  return await this.autoHeal.findElement(
    'wrong-username-id',     // ❌ Wrong selector
    'Username input field'   // ✅ AI uses this description
  );
}
```

Run tests and check the report to see:
- Original selector failed
- AI healed to correct selector
- Time taken and tokens used
- Next run uses cached selector (much faster!)

## Cost Estimation

### Google Gemini Pricing
- ~$0.075 per 1M input tokens
- ~1500 tokens per healing
- ~$0.0001 per healing (extremely cheap!)

### Example Costs
- **First run**: 10 healings = ~$0.001
- **Cached runs**: $0 (uses cache)
- **Monthly** (100 test runs): ~$0.10/month

## Benefits

✅ **Reduced Maintenance**: Cut test maintenance time by 60-80%
✅ **Self-Healing**: Tests automatically adapt to UI changes
✅ **Zero Code Changes**: Minimal modifications to existing tests
✅ **Smart Caching**: Remembers fixes to avoid repeated AI calls
✅ **Cost-Effective**: Intelligent caching minimizes API costs
✅ **Comprehensive Reports**: Detailed analytics and metrics

## Troubleshooting

### Module Not Found
If you see `Cannot find module '@sdetsanjay/autoheal-locator'`:
```bash
npm install @sdetsanjay/autoheal-locator
```

### API Key Issues
Ensure `.env` file exists and contains:
```env
GEMINI_API_KEY=your_actual_api_key
```

### TypeScript Errors
Verify all type definitions are installed:
```bash
npm install --save-dev @types/chai @types/mocha @types/node @types/selenium-webdriver
```

## Next Steps

1. Configure your API key in `.env`
2. Run the demo tests: `npm test`
3. View the generated reports
4. Try breaking a selector to see healing in action
5. Integrate AutoHeal into your own test suites

## Resources

- **NPM Package**: https://www.npmjs.com/package/@sdetsanjay/autoheal-locator
- **GitHub Repository**: https://github.com/SanjayPG/autoheal-locator-js
- **Test Website**: https://www.saucedemo.com
- **Google AI Studio**: https://makersuite.google.com/app/apikey

## Additional Configuration

### Changing AI Provider

To use a different AI provider, update `helpers/AutoHealHelper.ts`:

```typescript
// For OpenAI
.withAIProvider('openai')

// For Claude
.withAIProvider('claude')

// For DeepSeek
.withAIProvider('deepseek')

// For Grok
.withAIProvider('grok')

// For Groq
.withAIProvider('groq')
```

And add the corresponding API key to `.env`.

### Changing Healing Strategy

Modify the strategy in `helpers/AutoHealHelper.ts`:

```typescript
// Fast and cost-effective (DOM analysis only)
.withStrategy(ExecutionStrategy.DOM_ONLY)

// Most accurate (visual first)
.withStrategy(ExecutionStrategy.VISUAL_FIRST)

// Fastest healing (parallel processing)
.withStrategy(ExecutionStrategy.PARALLEL)

// Balanced approach (recommended)
.withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
```

---

**Implementation completed successfully!** 🎉
