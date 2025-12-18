# ❓ Frequently Asked Questions (FAQ)

Common questions about implementing AutoHeal in your project.

---

## 📦 **Installation & Setup**

### Q: Do I need to create package.json manually?

**A: No! You have 3 options:**

**Option 1 - Let npm create it (EASIEST):**
```bash
npm init -y
```
Then edit it to add your dependencies.

**Option 2 - Install AutoHeal first:**
```bash
npm install @sdetsanjay/autoheal-locator
```
This creates `package.json` automatically and adds AutoHeal to it!

**Option 3 - Create manually:**
Copy the package.json example from QUICK_START.md

**Recommended**: Use Option 1 (`npm init -y`) for beginners.

---

### Q: Do I need to install dotenv separately?

**A: No! It's already included.**

When you install `@sdetsanjay/autoheal-locator`, it automatically installs `dotenv` as a dependency.

**Proof:**
```bash
npm list dotenv
# Output:
# └─┬ @sdetsanjay/autoheal-locator@1.0.1
#   └── dotenv@16.6.1  ← Comes automatically!
```

**What you DO need to do:**
```typescript
import * as dotenv from 'dotenv';  // Import it
dotenv.config();                    // Use it to load .env file
```

**In package.json:**
```json
{
  "dependencies": {
    "@sdetsanjay/autoheal-locator": "^1.0.1",
    // ❌ Don't add dotenv here - it comes with AutoHeal!
  }
}
```

---

### Q: Why do I need both Mocha AND Chai?

**A: They do different jobs and work TOGETHER!**

| Package | Purpose | Provides |
|---------|---------|----------|
| **Mocha** | Test Runner | `describe()`, `it()`, `before()`, `after()` |
| **Chai** | Assertion Library | `expect()`, `should()`, `assert()` |

**Example showing both:**
```typescript
describe('Login Test', () => {           // ← Mocha (test suite)
  it('should login successfully', () => { // ← Mocha (test case)
    expect(result).to.equal('success');   // ← Chai (assertion)
  });
});
```

**Think of it like:**
- **Mocha** = The stadium where the game is played
- **Chai** = The referee checking if goals are valid

**Alternatives:**
- **Jest** = All-in-one (runner + assertions) - popular for React
- **Jasmine** = Similar to Mocha + Chai combined
- **Vitest** = Modern, fast alternative to Jest

---

## 🔧 **Configuration**

### Q: Can I use JavaScript instead of TypeScript?

**A: Yes!** But TypeScript is recommended.

**JavaScript version:**
```javascript
// helpers/AutoHealHelper.js
const { AutoHealLocator, ExecutionStrategy } = require('@sdetsanjay/autoheal-locator');

class AutoHealHelper {
  static instance = null;

  static getAutoHeal(driver) {
    if (!this.instance) {
      this.instance = AutoHealLocator.builder()
        .withSeleniumDriver(driver)
        .withAIProvider('gemini')
        .build();
    }
    return this.instance;
  }
}

module.exports = { AutoHealHelper };
```

**Why TypeScript is better:**
- ✅ Better IDE autocomplete
- ✅ Catch errors before running
- ✅ Industry standard for test automation
- ✅ Better refactoring support

---

### Q: Do I need tsconfig.json?

**A: Only if you're using TypeScript.**

If you use JavaScript, you can skip it!

If using TypeScript, create it with:
```bash
npx tsc --init
```

Or copy from QUICK_START.md.

---

### Q: Can I skip the .env file?

**A: You can, but it's NOT recommended.**

**Without .env (hardcoded - BAD!):**
```typescript
process.env.GEMINI_API_KEY = 'AIzaSy...'; // ❌ Never do this!
```

**With .env (secure - GOOD!):**
```env
GEMINI_API_KEY=AIzaSy...
```
```typescript
dotenv.config(); // ✅ Loads from .env
```

**Why use .env:**
- ✅ Keep secrets out of code
- ✅ Don't commit API keys to Git
- ✅ Easy to change per environment (dev/test/prod)

---

## 🧪 **Testing**

### Q: Why Mocha instead of Jest?

**A: Personal preference!**

**Mocha + Chai:**
- ✅ Most popular for Selenium tests
- ✅ Flexible, many plugins
- ✅ Works well with Selenium WebDriver
- ✅ This demo uses it

**Jest:**
- ✅ All-in-one (runner + assertions)
- ✅ Great for React/frontend testing
- ✅ Faster for unit tests
- ✅ You CAN use it with Selenium

**Use Jest instead?** Sure! Just replace Mocha/Chai:
```bash
npm uninstall mocha chai @types/mocha
npm install --save-dev jest @types/jest ts-jest
```

---

### Q: Do I need ChromeDriver?

**A: Yes, if you're testing on Chrome.**

ChromeDriver controls the Chrome browser.

**Install:**
```bash
npm install --save-dev chromedriver
```

**Already in package.json of this demo:**
```json
"devDependencies": {
  "chromedriver": "^119.0.0"
}
```

**Other browsers:**
- **Firefox**: `npm install geckodriver`
- **Edge**: `npm install @microsoft/edge-selenium-tools`
- **Safari**: Built-in on macOS

---

### Q: What's the minimum code to use AutoHeal?

**A: 4 steps:**

**1. Install:**
```bash
npm install @sdetsanjay/autoheal-locator selenium-webdriver
```

**2. Create .env:**
```env
GEMINI_API_KEY=your_key_here
```

**3. Write test:**
```typescript
import { Builder } from 'selenium-webdriver';
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';
import * as dotenv from 'dotenv';

dotenv.config();

const driver = await new Builder().forBrowser('chrome').build();

const autoHeal = AutoHealLocator.builder()
  .withSeleniumDriver(driver)
  .withAIProvider('gemini')
  .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
  .build();

const element = await autoHeal.findElement('username', 'Username field');
await element.sendKeys('myuser');

await driver.quit();
autoHeal.shutdown();
```

**4. Run:**
```bash
node test.js
```

That's it! No page objects, no helpers required (though recommended).

---

## 🤖 **AI Providers**

### Q: Which AI provider should I use?

**A: Google Gemini (recommended for beginners).**

**Why Gemini:**
- ✅ Free tier available
- ✅ Fast responses
- ✅ Low cost (~$0.0001 per healing)
- ✅ Easy to get API key
- ✅ Good quality

**Alternatives:**
| Provider | Best For | Cost |
|----------|----------|------|
| **Gemini** | Beginners, cost-sensitive | Cheapest |
| **OpenAI GPT-4** | Best quality | Higher cost |
| **Claude** | Privacy-focused | Moderate |
| **DeepSeek** | Budget option | Very cheap |
| **Groq** | Speed | Fast, moderate cost |

**Change provider in code:**
```typescript
.withAIProvider('gemini')   // Default
.withAIProvider('openai')   // OpenAI
.withAIProvider('claude')   // Anthropic
.withAIProvider('deepseek') // DeepSeek
```

**Change API key in .env:**
```env
GEMINI_API_KEY=xxx
# OR
OPENAI_API_KEY=xxx
# OR
CLAUDE_API_KEY=xxx
```

---

### Q: How much does AI healing cost?

**A: Very cheap with Google Gemini!**

**Gemini Pricing:**
- ~$0.075 per 1M tokens
- ~1500 tokens per healing
- **~$0.0001 per healing** (1/100th of a cent)

**Example:**
- 100 tests, 10 selectors break = 10 healings
- Cost: 10 × $0.0001 = **$0.001** (one-tenth of a cent)
- Next run: **$0** (cached!)

**Monthly estimate:**
- 100 test runs with 10 healings each
- First runs: ~$0.10
- **Average with caching: ~$0.02/month**

Cheaper than a cup of coffee! ☕

---

## 📂 **Project Structure**

### Q: Do I need the helpers/ and pages/ folders?

**A: No, but highly recommended!**

**Minimum structure:**
```
my-project/
├── test.js       // Everything in one file (not recommended)
├── package.json
└── .env
```

**Recommended structure:**
```
my-project/
├── helpers/
│   └── AutoHealHelper.ts    // Singleton manager
├── pages/
│   └── LoginPage.ts         // Page Object
├── tests/
│   └── login.spec.ts        // Tests
├── package.json
└── .env
```

**Why?**
- ✅ Better organization
- ✅ Reusable code
- ✅ Easier to maintain
- ✅ Industry best practice

---

### Q: Can I put tests in a different folder?

**A: Yes!** Just update package.json:

```json
{
  "scripts": {
    "test": "mocha 'my-custom-tests/**/*.spec.ts'"
  }
}
```

Or tsconfig.json:
```json
{
  "include": ["my-custom-tests/**/*"]
}
```

---

## 🐛 **Troubleshooting**

### Q: Error: "Cannot find module '@sdetsanjay/autoheal-locator'"

**A: The package isn't installed.**

**Solution:**
```bash
npm install @sdetsanjay/autoheal-locator
```

Or reinstall everything:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### Q: Error: "Cannot find module 'dotenv'"

**A: This shouldn't happen!**

dotenv is installed with AutoHeal. If you see this:

**Solution:**
```bash
npm list dotenv  # Check if it exists
npm install      # Reinstall all deps
```

---

### Q: ChromeDriver version mismatch error?

**A: ChromeDriver version doesn't match your Chrome browser.**

**Solution:**
```bash
npm install chromedriver@latest
```

Or check your Chrome version:
1. Open Chrome
2. Menu → Help → About Google Chrome
3. Note the version (e.g., 119.0.6045.105)
4. Install matching ChromeDriver:
```bash
npm install chromedriver@119
```

---

### Q: Tests are slow / timing out?

**A: Increase timeout in tests:**

```typescript
describe('My Tests', () => {
  before(async function() {
    this.timeout(60000); // ← 60 seconds
  });

  it('my test', async function() {
    this.timeout(30000); // ← 30 seconds for this test
  });
});
```

Or in package.json:
```json
{
  "scripts": {
    "test": "mocha --timeout 60000"  // 60 seconds
  }
}
```

---

## 📊 **Reports & Caching**

### Q: Where are reports generated?

**A: In `autoheal-reports/` folder.**

**Generated files:**
- `AutoHeal_YYYY-MM-DD_HH-MM-SS_Report.html` (HTML report)
- `AutoHeal_YYYY-MM-DD_HH-MM-SS_Report.json` (JSON report)

**View HTML report:**
Double-click the HTML file to open in browser.

**Change output folder:**
```typescript
AutoHealHelper.generateReports('./my-custom-folder');
```

---

### Q: How does caching work?

**A: AutoHeal caches healed selectors in `autoheal-cache/selectors.json`.**

**First run:**
1. Selector breaks
2. AI heals it (~2000ms, costs $0.0001)
3. Saves to cache

**Second run:**
1. Selector breaks
2. Loads from cache (~50ms, costs $0)
3. ✅ 40x faster, free!

**Clear cache:**
```bash
rm -rf autoheal-cache
```

Or in code:
```typescript
AutoHealHelper.clearCache();
```

---

## 🚀 **Best Practices**

### Q: What's the best project structure for beginners?

**A: Page Object Model (POM):**

```
my-project/
├── helpers/
│   └── AutoHealHelper.ts       // Singleton
├── pages/
│   ├── LoginPage.ts            // Page objects
│   ├── HomePage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts           // Test specs
│   ├── checkout.spec.ts
│   └── e2e.spec.ts
├── .env                        // API key
├── package.json                // Dependencies
└── tsconfig.json               // TS config
```

---

### Q: Should I commit .env to Git?

**A: NO! NEVER!**

**Add to .gitignore:**
```
.env
node_modules/
autoheal-cache/
autoheal-reports/
```

**Instead:**
Create `.env.example`:
```env
GEMINI_API_KEY=your_key_here
```

Commit this, not `.env`.

---

## 💡 **Quick Reference**

**Install AutoHeal:**
```bash
npm install @sdetsanjay/autoheal-locator
```

**Run tests:**
```bash
npm test
```

**Update ChromeDriver:**
```bash
npm install chromedriver@latest
```

**Clear cache:**
```bash
rm -rf autoheal-cache
```

**Check TypeScript:**
```bash
npx tsc --noEmit
```

---

## 📚 **Related Documentation**

- [README.md](README.md) - Complete documentation
- [QUICK_START.md](QUICK_START.md) - Step-by-step beginner guide
- [DEPENDENCIES.md](DEPENDENCIES.md) - What gets installed
- [CHECKLIST.md](CHECKLIST.md) - Implementation checklist
- [START_HERE.md](START_HERE.md) - Navigation guide

---

**Still have questions?** Check the [Troubleshooting section](README.md#-troubleshooting) in README.md!
