# AutoHeal Selenium TypeScript Demo

AI-powered self-healing test automation for Selenium WebDriver with automatic selector detection, comprehensive reporting, and intelligent caching.

## ⚡ Quick Overview

```typescript
// Install
npm install @sdetsanjay/autoheal-locator

// Use in your tests
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';

const autoHeal = AutoHealLocator.builder()
  .withSeleniumDriver(driver)
  .withAIProvider('gemini')  // Get free key: https://makersuite.google.com/app/apikey
  .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
  .build();

// Find elements with auto-healing
const element = await autoHeal.findElement('username', 'Username input field');
```

**What you need:**
1. ✅ Node.js 16+
2. ✅ An AI API key (Google Gemini recommended - free tier available)
3. ✅ 5 minutes to integrate

---

## 🎯 New to AutoHeal? Start Here!

**First time with AutoHeal or need quick navigation?**

👉 **[START HERE - Navigation Guide](START_HERE.md)** 👈

This guide helps you:
- ✅ Choose the right path (Demo, Implementation, or Learning)
- ✅ Navigate all documentation efficiently
- ✅ Get started in 5 minutes
- ✅ Find answers to common questions

**Already know what you need?** Continue reading below.

---

## 📚 Table of Contents

- **[START HERE - Navigation Guide](START_HERE.md)** - First time? Start here for guided navigation
- [Quick Start (Run Demo)](#-quick-start) - Run this demo project in 5 minutes
- [Implementing in Your Own Project](#-implementing-in-your-own-project) - Add AutoHeal to existing project
- [AI Provider Setup](#-ai-provider-setup) - Configure AI providers
- [Testing AI Healing](#-testing-ai-healing) - See healing in action
- [How It Works](#-how-it-works) - Understanding the healing flow
- [Configuration](#-configuration) - Advanced configuration options
- [Best Practices](#-best-practices) - Writing effective AutoHeal selectors
- [Troubleshooting](#-troubleshooting) - Common issues and solutions

## 🚀 Quick Start

**This section is for running the demo project. To add AutoHeal to your own project, see [Implementing in Your Own Project](#-implementing-in-your-own-project).**

### Prerequisites
- Node.js 16 or higher
- Google Gemini API Key ([Get free key](https://makersuite.google.com/app/apikey))
- Chrome browser

### 1. Install Dependencies
```bash
npm install
```

Note: This project uses `@sdetsanjay/autoheal-locator` from npm. ChromeDriver is automatically installed via the `chromedriver` package.

### 2. Configure Environment
```bash
copy .env.example .env
```

Edit `.env` and add your API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 3. Run Tests
```bash
npm test              # Run all tests
npm run test:single   # Run single test file
```

### 4. View Reports

**AutoHeal Report:**
```bash
start autoheal-reports\AutoHeal_*_Report.html
```

## 📊 What You'll See

### Console Output
```
✅ AutoHeal initialized
Original selector worked: user-name
✅ SUCCESS ✅ [68ms] user-name → user-name

============================================================
AUTOHEAL TEST SUMMARY
============================================================
Total: 9 | Success: 9 | Failed: 0
Original: 9 | DOM Healed: 0 | Visual: 0 | Cached: 0
============================================================
📊 HTML Report generated: autoheal-reports\AutoHeal_2024-01-15_10-30-45_Report.html
```

### AutoHeal HTML Report
The interactive report includes:
- **Summary Statistics** - Success rates, healing breakdown, timing
- **Detailed Selector Table** - Filterable by strategy, sortable, searchable
- **AI Implementation Details** - Reasoning, token usage, costs
- **Performance Metrics** - Execution times, cache hit rates
- **Cost Tracking** - Token consumption and estimated costs

## 🏗️ Implementing in Your Own Project

Want to add AutoHeal to your existing Selenium TypeScript project? Follow these steps:

### Step 1: Install the Package

```bash
npm install @sdetsanjay/autoheal-locator
```

### Step 2: Create AutoHealHelper

Create `helpers/AutoHealHelper.ts`:

```typescript
import { WebDriver } from 'selenium-webdriver';
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';

export class AutoHealHelper {
  private static instance: AutoHealLocator | null = null;

  /**
   * Simple version - Uses Gemini with default settings
   * Perfect for beginners who just want it to work!
   */
  static getAutoHeal(driver: WebDriver): AutoHealLocator {
    if (!this.instance) {
      this.instance = AutoHealLocator.builder()
        .withSeleniumDriver(driver)
        .withAIProvider('gemini')
        .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
        .build();
      console.log('✅ AutoHeal initialized (simple mode - Gemini with SMART_SEQUENTIAL)');
    }
    return this.instance;
  }

  /**
   * Advanced version - Reads ALL configuration from .env file
   * The AutoHeal library automatically reads all AUTOHEAL_* environment variables
   * Gives full flexibility through .env configuration
   */
  static getAutoHealWithConfig(driver: WebDriver): AutoHealLocator {
    if (!this.instance) {
      // The library will automatically read all AUTOHEAL_* env vars!
      this.instance = AutoHealLocator.builder()
        .withSeleniumDriver(driver)
        .build();

      console.log('✅ AutoHeal initialized with config from .env file');
    }
    return this.instance;
  }

  static reset(): void {
    if (this.instance) {
      this.instance.shutdown();
      this.instance = null;
    }
  }

  static clearCache(): void {
    if (this.instance) {
      this.instance.clearCache();
    }
  }

  static getMetrics() {
    return this.instance?.getCacheMetrics();
  }

  static generateReports(outputDir: string = './autoheal-reports'): void {
    if (this.instance) {
      this.instance.shutdown(outputDir);
    }
  }
}
```

**Choose Your Approach:**

**Option 1: Simple Mode (Recommended for Beginners)**
- Use `getAutoHeal(driver)` - Hardcoded Gemini provider
- Only needs `GEMINI_API_KEY` in `.env` file
- Perfect for getting started quickly

**Option 2: Advanced Mode (Full Control)**
- Use `getAutoHealWithConfig(driver)` - Reads from `.env` file
- Configure provider, model, strategy, cache, etc. via environment variables
- Perfect when you need flexibility without code changes

### Step 3: Set Up Environment Variables

Create a `.env` file in your project root:

```env
GEMINI_API_KEY=your_api_key_here
```

**Note**: `dotenv` is already included in the package dependencies, so it's installed automatically with `npm install`.

Load it in your test file:

```typescript
import * as dotenv from 'dotenv';
dotenv.config();
```

### Step 4: Update Your Page Objects

```typescript
import { WebDriver, WebElement } from 'selenium-webdriver';
import { AutoHealHelper } from '../helpers/AutoHealHelper';

export class LoginPage {
  private driver: WebDriver;
  private autoHeal: any;

  constructor(driver: WebDriver) {
    this.driver = driver;
    this.autoHeal = AutoHealHelper.getAutoHeal(driver);
  }

  // Replace driver.findElement() with autoHeal.findElement()
  async getUsernameInput(): Promise<WebElement> {
    // Before: return await this.driver.findElement(By.id('username'));
    // After:
    return await this.autoHeal.findElement('username', 'Username input field');
  }

  async getPasswordInput(): Promise<WebElement> {
    return await this.autoHeal.findElement('password', 'Password input field');
  }

  async getLoginButton(): Promise<WebElement> {
    return await this.autoHeal.findElement('.login-button', 'Login button');
  }
}
```

### Step 5: Generate Reports in Tests

Add report generation to your test cleanup:

```typescript
import { AutoHealHelper } from '../helpers/AutoHealHelper';

describe('My Tests', () => {
  let driver: WebDriver;

  after(async function() {
    // Generate reports before quitting
    AutoHealHelper.generateReports('./autoheal-reports');

    if (driver) {
      await driver.quit();
    }
    AutoHealHelper.reset();
  });
});
```

### Step 6: Run Your Tests

```bash
npm test
```

Check the `autoheal-reports/` folder for detailed healing analytics!

---

## 🤖 AI Provider Setup

AutoHeal supports multiple AI providers. Choose one and get your API key:

| Provider | Models | Get API Key | Cost |
|----------|--------|-------------|------|
| **Google Gemini** ⭐ | Gemini 1.5 Flash, Pro | [Get Key](https://makersuite.google.com/app/apikey) | ~$0.0001/healing |
| **OpenAI** | GPT-4, GPT-3.5 | [Get Key](https://platform.openai.com/api-keys) | Variable |
| **Anthropic Claude** | Claude 3 Opus, Sonnet, Haiku | [Get Key](https://console.anthropic.com/) | Variable |
| **DeepSeek** | DeepSeek V2, V3 | [Get Key](https://platform.deepseek.com/) | Low cost |
| **Grok** | Grok-2, Grok-beta | [Get Key](https://console.x.ai/) | Variable |
| **Groq** | LLaMA, Mixtral | [Get Key](https://console.groq.com/) | Fast inference |

⭐ **Recommended**: Google Gemini for fast, cost-effective healing.

### Configuring a Different Provider

1. Get your API key from the provider's website
2. Add to `.env`:
   ```env
   OPENAI_API_KEY=your_key_here
   # or
   CLAUDE_API_KEY=your_key_here
   # or
   DEEPSEEK_API_KEY=your_key_here
   ```

3. Update `helpers/AutoHealHelper.ts`:
   ```typescript
   .withAIProvider('openai')  // or 'claude', 'deepseek', 'grok', 'groq'
   ```

## 🎯 Testing AI Healing

Want to see AI healing in action? Break a selector intentionally!

**Edit `pages/LoginPage.ts`:**
```typescript
async getUsernameInput(): Promise<WebElement> {
  // Change to wrong selector to test healing
  return await this.autoHeal.findElement(
    'wrong-username-id',      // ❌ Wrong selector
    'Username input field'    // ✅ AI uses this description
  );
}
```

**Run tests and watch AutoHeal work:**
```bash
npm test
```

**Check the report to see:**
- Original selector: `wrong-username-id` (failed)
- AI healed to: `user-name` (success!)
- Time taken: ~2000ms
- Tokens used: ~1500
- Cost: ~$0.0001
- Next run: Cached! (~50ms, $0)

## 📁 Project Structure

```
autoheal-selenium-demo-ts/
├── helpers/
│   └── AutoHealHelper.ts          # AutoHeal singleton initialization
├── pages/
│   ├── LoginPage.ts               # Login page object
│   └── InventoryPage.ts           # Inventory page object
├── tests/
│   └── login.spec.ts              # Test specifications
├── autoheal-reports/              # Generated reports (after tests)
├── autoheal-cache/                # Cached selectors (auto-created)
│   └── selectors.json             # LRU cache of healed selectors
├── .env                           # Your API keys (create from .env.example)
├── .env.example                   # Environment template
├── package.json                   # npm configuration
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## 🔧 How It Works

### Self-Healing Flow

```
1. Try Original Selector
   └─ Success? ✅ Done
   └─ Failed? → Continue

2. Check Cache
   └─ Found? ✅ Use cached selector
   └─ Not found? → Continue

3. AI Healing (DOM Analysis)
   └─ Analyze page HTML
   └─ Find best selector
   └─ Success? ✅ Cache & use
   └─ Failed? → Continue

4. AI Healing (Visual Analysis)
   └─ Take screenshot
   └─ Analyze visually
   └─ Find element coordinates
   └─ Success? ✅ Cache & use
   └─ Failed? ❌ Report failure
```

### Automatic Selector Detection

The Selenium adapter **automatically detects** selector types:

```typescript
// You provide just the selector string
await autoHeal.findElement('user-name', 'Username input');

// AutoHeal automatically detects:
'user-name'                    → By.id('user-name')
'.login-form'                  → By.css('.login-form')
'//div[@class="container"]'    → By.xpath('//div[@class="container"]')
```

**Detection Rules:**
1. Starts with `//` or `(//` → XPath
2. Starts with `.` or `#` or `[` → CSS
3. Otherwise → ID (most common)

### API Reference

**Main Method:**
```typescript
findElement(selector: string, description: string): Promise<WebElement>
```

**Parameters:**
- `selector` (string): The element selector (ID, CSS, or XPath)
- `description` (string): Human-readable description for AI healing

**Returns:** Promise<WebElement> - Standard Selenium WebElement

**Example:**
```typescript
const button = await autoHeal.findElement('submit-btn', 'Submit button on login form');
await button.click();
```

### Healing Strategies

AutoHeal supports multiple strategies (configured in `AutoHealHelper.ts`):

**SMART_SEQUENTIAL** (Recommended - Default)
- Tries: Original → Cache → DOM AI → Visual AI
- Best balance of speed, cost, and accuracy

**DOM_ONLY**
- Tries: Original → Cache → DOM AI
- Fast and cheap, no visual analysis

**VISUAL_FIRST**
- Tries: Original → Cache → Visual AI → DOM AI
- Most accurate for complex UIs

**PARALLEL**
- Runs DOM and Visual AI simultaneously
- Fastest healing, higher cost

### Caching System

Healed selectors are cached in `autoheal-cache/selectors.json`:

```json
{
  "user-name__Username input field": {
    "selector": "user-name",
    "description": "Username input field",
    "strategy": "DOM_ANALYSIS",
    "lastUsed": "2024-01-15T10:30:45.000Z",
    "hitCount": 3
  }
}
```

**Cache Benefits:**
- ⚡ Fast retrieval (~50ms vs ~2000ms)
- 💰 Zero AI cost for cached selectors
- 📊 LRU eviction policy (configurable size)
- ⏱️ TTL support (optional expiration)

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Required
GEMINI_API_KEY=your_api_key_here

# Optional (defaults shown)
# MAX_RETRIES=3
# TIMEOUT_MS=10000
# CACHE_SIZE=100
# CACHE_TTL_HOURS=24
```

### Code Configuration (helpers/AutoHealHelper.ts)

```typescript
AutoHealLocator.builder()
  .withSeleniumDriver(driver)
  .withAIProvider('gemini')                    // AI provider
  .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)  // Healing strategy
  .withConfig({
    aiTimeout: 30000,                          // AI request timeout
    maxRetries: 3,                             // Max retry attempts
    cache: {
      enabled: true,                           // Enable caching
      maxSize: 100,                            // Max cached selectors
      ttlHours: 24                             // Cache expiration
    },
    reporting: {
      enabled: true,                           // Generate reports
      generateHTML: true,                      // HTML report
      generateJSON: true,                      // JSON report
      generateText: true                       // Text summary
    }
  })
  .build();
```

## 🎨 Advanced Usage Examples

### Example 1: Simple Page Object

```typescript
import { WebDriver, WebElement } from 'selenium-webdriver';
import { AutoHealHelper } from '../helpers/AutoHealHelper';

export class LoginPage {
  private driver: WebDriver;
  private autoHeal: any;

  constructor(driver: WebDriver) {
    this.driver = driver;
    this.autoHeal = AutoHealHelper.getAutoHeal(driver);
  }

  async login(username: string, password: string): Promise<void> {
    const usernameInput = await this.autoHeal.findElement('username', 'Username field');
    const passwordInput = await this.autoHeal.findElement('password', 'Password field');
    const loginBtn = await this.autoHeal.findElement('.login-btn', 'Login button');

    await usernameInput.sendKeys(username);
    await passwordInput.sendKeys(password);
    await loginBtn.click();
  }
}
```

### Example 2: Finding Multiple Selector Types

```typescript
// ID selector (auto-detected)
const element1 = await autoHeal.findElement('submit-btn', 'Submit button');

// CSS selector (auto-detected)
const element2 = await autoHeal.findElement('.primary-button', 'Primary action button');

// CSS attribute selector (auto-detected)
const element3 = await autoHeal.findElement('[data-testid="login"]', 'Login button');

// XPath selector (auto-detected)
const element4 = await autoHeal.findElement('//button[@type="submit"]', 'Submit button');
```

### Example 3: Complete Test Suite

```typescript
import { Builder, WebDriver } from 'selenium-webdriver';
import { AutoHealHelper } from '../helpers/AutoHealHelper';
import { LoginPage } from '../pages/LoginPage';
import * as dotenv from 'dotenv';

dotenv.config();

describe('Login Tests', () => {
  let driver: WebDriver;
  let loginPage: LoginPage;

  before(async function() {
    this.timeout(30000);
    driver = await new Builder().forBrowser('chrome').build();
    await driver.manage().window().maximize();
  });

  beforeEach(async () => {
    loginPage = new LoginPage(driver);
    await driver.get('https://example.com/login');
  });

  it('should login successfully', async function() {
    this.timeout(60000);
    await loginPage.login('testuser', 'password123');

    // Add assertions...
  });

  after(async function() {
    this.timeout(10000);

    // Generate AutoHeal reports
    AutoHealHelper.generateReports('./autoheal-reports');

    if (driver) {
      await driver.quit();
    }
    AutoHealHelper.reset();
  });
});
```

## 📊 Understanding Reports

### HTML Report Features

**Summary Section:**
- Total selectors used
- Success vs failure rate
- Healing strategy breakdown
- Cache hit rate
- Total execution time
- Token usage and costs

**Selector Table:**
- **Filterable** by strategy (Original, Cache, DOM, Visual)
- **Sortable** by any column
- **Searchable** by selector or description
- **Color-coded** rows:
  - 🟢 Green: Original selector worked
  - 🔵 Blue: Cache hit
  - 🟡 Yellow: DOM healing
  - 🟣 Purple: Visual healing
  - 🔴 Red: Failed

**AI Details:**
- Element details found
- AI reasoning
- Tokens used
- Estimated cost

### JSON Report

Machine-readable format for CI/CD integration:

```json
{
  "testRunId": "20240115-103045",
  "startTime": "2024-01-15T10:30:45.000Z",
  "endTime": "2024-01-15T10:31:12.000Z",
  "summary": {
    "totalSelectors": 9,
    "successCount": 9,
    "failedCount": 0,
    "originalSelectorWorked": 9,
    "domHealed": 0,
    "visualHealed": 0,
    "cachedHealed": 0
  },
  "reports": [...]
}
```

## 💡 Best Practices

### 1. Use Descriptive Element Descriptions

```typescript
// ✅ Good - AI can understand context
'Submit button on login form'
'Username input field in header'
'Product title in first cart item'

// ❌ Bad - Too generic
'Button'
'Input'
'Text'
```

### 2. Start with Stable Selectors

Prefer (in order):
1. IDs: `user-name` (auto-detected as By.id)
2. Test IDs: `[data-testid="login-button"]` (CSS)
3. Stable classes: `.login-form-submit` (CSS)
4. Semantic attributes: `[name="username"]` (CSS)

Avoid:
- Positional selectors: `.form > div:nth-child(3) > button`
- Dynamic classes: `.css-abc123-xyz`
- Complex XPath: `//div[contains(@class,'x')]/following-sibling::div[2]`

### 3. Leverage Auto-Detection

```typescript
// ✅ Simple and clean
await autoHeal.findElement('username', 'Username field');

// ❌ Don't manually specify selector type
// AutoHeal does this automatically!
```

### 4. Monitor AI Usage

- Check reports after test runs
- Look for frequently healed selectors
- Update selectors in code if healing too often
- Cache will help reduce costs over time

### 5. Configure Healing Strategy

```typescript
// For stable apps with occasional changes
ExecutionStrategy.SMART_SEQUENTIAL  // Balanced

// For fast CI/CD with stable selectors
ExecutionStrategy.DOM_ONLY          // Fast & cheap

// For complex visual UIs
ExecutionStrategy.VISUAL_FIRST      // Most accurate
```

### 6. Always Generate Reports

```typescript
after(async () => {
  AutoHealHelper.generateReports('./autoheal-reports');
  await driver.quit();
});
```

Benefits:
- Track healing patterns
- Monitor AI costs
- Identify flaky selectors
- Archive for trend analysis

## 🔍 Troubleshooting

### Tests Failing to Start

**Issue:** `Cannot find module '@sdetsanjay/autoheal-locator'`

**Solution:**
```bash
npm install @sdetsanjay/autoheal-locator
```

### ChromeDriver Issues

**Issue:** ChromeDriver version mismatch with Chrome

**Solution:**
```bash
npm install chromedriver@latest
```

Or specify version in `package.json`:
```json
{
  "devDependencies": {
    "chromedriver": "^119.0.0"
  }
}
```

### AI Healing Not Working

**Issue:** Original selector fails, but AI doesn't heal

**Checklist:**
1. ✅ Valid API key in `.env`
2. ✅ Element description is descriptive
3. ✅ Element exists on page (check manually)
4. ✅ No network issues (check console)

**Debug:**
```typescript
.withConfig({
  logging: {
    level: 'debug',
    logToConsole: true
  }
})
```

### High AI Costs

**Issue:** Too many AI healing calls

**Solutions:**
1. **Fix flaky selectors** - Update selectors that heal frequently
2. **Enable cache** - Ensure caching is enabled and working
3. **Use DOM_ONLY** - Switch to cheaper strategy
4. **Increase cache size** - Store more healed selectors

**Check report** to identify which selectors heal most often.

### Cache Not Working

**Issue:** Same selector heals every time

**Check:**
1. Cache directory exists: `autoheal-cache/`
2. Cache file created: `autoheal-cache/selectors.json`
3. Cache enabled in config
4. File permissions (write access)

**Force cache clear:**
```bash
rm -rf autoheal-cache
```

### Report Not Generated

**Issue:** No HTML/JSON report after tests

**Check:**
1. `AutoHealHelper.generateReports()` called in `after()` hook
2. `reporting.enabled: true` in config
3. Output directory has write permissions
4. No errors in console

## 💰 Cost Estimation

### Google Gemini Pricing (as of 2024)

- **Gemini 1.5 Flash**: ~$0.075 per 1M input tokens
- **Average healing**: ~1500 tokens per selector
- **Cost per healing**: ~$0.0001 (one hundredth of a cent)

### Example Project Costs

**100 selectors, 10% need healing:**
- Healings: 10
- Tokens: 10 × 1500 = 15,000
- Cost: ~$0.001

**With caching (subsequent runs):**
- Healings: 0 (all cached)
- Cost: $0

**Monthly (100 test runs):**
- First run each selector: ~$0.001
- Cached runs: $0
- Total: ~$0.10/month (extremely cheap!)

## 🔗 Resources

- **Test Website**: [SauceDemo](https://www.saucedemo.com)
- **Selenium Docs**: [selenium.dev](https://www.selenium.dev)
- **Gemini API**: [Google AI Studio](https://makersuite.google.com/app/apikey)
- **AutoHeal NPM Package**: [@sdetsanjay/autoheal-locator](https://www.npmjs.com/package/@sdetsanjay/autoheal-locator)
- **AutoHeal GitHub**: [SanjayPG/autoheal-locator-js](https://github.com/SanjayPG/autoheal-locator-js)

## 🆚 Selenium vs Playwright

Both AutoHeal adapters provide the same features, but APIs differ:

| Feature | Selenium | Playwright |
|---------|----------|------------|
| **API** | `.findElement(selector, desc)` | `.find(page, selector, desc)` |
| **Returns** | Selenium `WebElement` | Playwright `Locator` |
| **Selector Auto-detect** | ✅ ID/CSS/XPath | ❌ CSS only |
| **Auto-waiting** | ❌ Manual waits needed | ✅ Built-in |
| **Setup** | Requires chromedriver | Easier |

**Choose Selenium if:**
- Existing Selenium tests to migrate
- Team familiar with WebDriver API
- Need ID/CSS/XPath auto-detection
- Integration with Selenium Grid
- Wider browser support needs

**Choose Playwright if:**
- Starting a new project
- Want modern async/await API
- Need built-in auto-waiting
- Want better debugging tools

## ✨ Key Advantages of Selenium Adapter

### 1. Automatic Selector Type Detection

```typescript
// No need to specify By.id, By.css, By.xpath
await autoHeal.findElement('username', 'Username field');      // → By.id
await autoHeal.findElement('.login-btn', 'Login button');      // → By.css
await autoHeal.findElement('//button', 'Submit button');       // → By.xpath
```

### 2. Familiar WebDriver API

```typescript
const element = await autoHeal.findElement('username', 'Username');
await element.sendKeys('myusername');
await element.click();
await element.getText();
```

### 3. Drop-in Replacement

```typescript
// Before
const element = await driver.findElement(By.id('username'));

// After - just add description for AI healing
const element = await autoHeal.findElement('username', 'Username field');
```

## 🚀 Next Steps

1. ✅ Run the demo tests
2. ✅ View the reports
3. ✅ Break a selector intentionally
4. ✅ Watch AI heal it
5. ✅ Check cache on second run
6. ✅ Integrate into your project!

## 📞 Support

If you encounter issues:
1. Check this README's Troubleshooting section
2. Verify `.env` configuration
3. Ensure dependencies are installed
4. Check Node.js version (16+ required)
5. Review AutoHeal reports for errors

---

**Happy Testing! 🚗**
