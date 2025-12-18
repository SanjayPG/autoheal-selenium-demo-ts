# 🚀 Quick Start Guide - Complete Beginner Edition

This guide assumes you're **completely new to programming**. Follow each step exactly, and you'll have AutoHeal running in 15 minutes!

---

## ✅ Prerequisites (Check These First)

Before starting, make sure you have:

1. **Node.js 16 or higher** installed
   - Check: Open terminal/command prompt and type: `node --version`
   - If not installed, download from: https://nodejs.org/

2. **A code editor** (VS Code recommended)
   - Download from: https://code.visualstudio.com/

3. **Chrome browser** installed

---

## 📁 Step 1: Create Your Project Folder (1 minute)

### Action:
Create a new folder for your project and open it in your code editor.

```bash
# Create folder
mkdir my-autoheal-project

# Go into the folder
cd my-autoheal-project
```

Or use your file explorer:
- Right-click → New Folder → Name it `my-autoheal-project`
- Open this folder in VS Code

**Verify**: You should see an empty folder in VS Code.

---

## 📄 Step 2: Create package.json (2 minutes)

### What is package.json?
This file tells Node.js what packages your project needs.

### Option A: Let npm create it for you (RECOMMENDED - Easier!)

Run this command in terminal:

```bash
npm init -y
```

This creates a basic `package.json` automatically! ✅

**Then** add the test script and dependencies manually:

Open the created `package.json` and replace its contents with:

```json
{
  "name": "my-autoheal-project",
  "version": "1.0.0",
  "description": "AutoHeal Selenium Testing Project",
  "scripts": {
    "test": "mocha --require ts-node/register 'tests/**/*.spec.ts' --timeout 60000"
  },
  "dependencies": {
    "@sdetsanjay/autoheal-locator": "^1.0.1",
    "selenium-webdriver": "^4.15.0"
  },
  "devDependencies": {
    "@types/mocha": "^10.0.0",
    "@types/node": "^20.0.0",
    "@types/selenium-webdriver": "^4.1.20",
    "chai": "^4.3.10",
    "chromedriver": "^119.0.0",
    "mocha": "^10.2.0",
    "ts-node": "^10.9.0",
    "typescript": "^5.2.0"
  }
}
```

### Option B: Create it manually

1. In VS Code: Right-click in the file explorer → New File
2. Name it: `package.json` (exactly, no .txt extension)
3. Copy the entire code above and paste it
4. Save the file (Ctrl+S or Cmd+S)

**Verify**: You should see `package.json` in your project folder.

---

## 📦 Step 3: Install All Packages (2 minutes)

### What does this do?
This command reads `package.json` and downloads all the packages you need automatically.

### Action:
Open the terminal in VS Code (View → Terminal) and run:

```bash
npm install
```

**What happens**:
- Creates `node_modules` folder (contains all packages)
- Creates `package-lock.json` (locks package versions)
- Downloads **AutoHeal** (AI-powered element locator)
- Downloads **Selenium** WebDriver (browser automation)
- Downloads **TypeScript** and **ts-node** (to run TypeScript)
- Downloads **Mocha** (test runner) and **Chai** (assertions)
- Downloads **ChromeDriver** (controls Chrome browser)
- This takes 1-2 minutes depending on your internet speed

**Verify**: You should see:
- ✅ `node_modules` folder created
- ✅ `package-lock.json` file created
- ✅ No error messages in terminal

---

## 🔑 Step 4: Get Your AI API Key (2 minutes)

### Choose Your AI Provider

AutoHeal works with **multiple AI providers**. Choose ONE that works for you:

| Provider | Best For | Get API Key |
|----------|----------|-------------|
| **Google Gemini** ⭐ | Beginners (Free tier, fast) | [Get Key](https://makersuite.google.com/app/apikey) |
| **OpenAI** | Best quality (GPT-4) | [Get Key](https://platform.openai.com/api-keys) |
| **Groq** | Fastest responses | [Get Key](https://console.groq.com/) |
| **Anthropic Claude** | Privacy-focused | [Get Key](https://console.anthropic.com/) |
| **DeepSeek** | Budget-friendly | [Get Key](https://platform.deepseek.com/) |

⭐ **Recommended for beginners**: Google Gemini (free tier available)

### Action (Using Google Gemini):
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key (looks like: `AIzaSyA...`)

**Using a different provider?** Get your API key from the links above.

**Keep this key safe!** You'll use it in the next step.

---

## 🔐 Step 5: Create .env File (1 minute)

### What is .env?
This file stores your secret API key so it's not visible in your code.

### Action:
Create a file named **`.env`** in your project root folder.

**File**: `.env`

**If using Google Gemini:**
```env
GEMINI_API_KEY=paste_your_actual_api_key_here
```

**If using OpenAI:**
```env
OPENAI_API_KEY=paste_your_actual_api_key_here
```

**If using Groq:**
```env
GROQ_API_KEY=paste_your_actual_api_key_here
```

**If using Anthropic Claude:**
```env
CLAUDE_API_KEY=paste_your_actual_api_key_here
```

**If using DeepSeek:**
```env
DEEPSEEK_API_KEY=paste_your_actual_api_key_here
```

**How to create**:
1. In VS Code: Right-click → New File
2. Name it: `.env` (starts with a dot, no extension)
3. Choose the line for YOUR provider from above
4. Replace `paste_your_actual_api_key_here` with your actual key from Step 4
5. Save the file

**Example** (don't use this key, use yours):
```env
GEMINI_API_KEY=AIzaSyABCDEF1234567890
```

**Verify**: You should see `.env` file with your real API key inside.

---

## 📂 Step 6: Create TypeScript Config (1 minute)

### What is tsconfig.json?
This tells TypeScript how to compile your code.

### Action:
Create a file named **`tsconfig.json`** in your project root folder.

**File**: `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["helpers/**/*", "pages/**/*", "tests/**/*"],
  "exclude": ["node_modules"]
}
```

**Verify**: You should see `tsconfig.json` in your project folder.

---

## 📁 Step 7: Create Folder Structure (1 minute)

### Action:
Create these three folders inside your project:

```
my-autoheal-project/
├── helpers/    (create this folder)
├── pages/      (create this folder)
└── tests/      (create this folder)
```

**How to create folders in VS Code**:
1. Right-click in file explorer → New Folder
2. Create folder named `helpers`
3. Create folder named `pages`
4. Create folder named `tests`

**Verify**: Your project should look like this:
```
my-autoheal-project/
├── helpers/
├── pages/
├── tests/
├── node_modules/
├── .env
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## 🛠️ Step 8: Create AutoHealHelper Class (2 minutes)

### What is this?
This is a helper class that manages AutoHeal for you.

### Action:
Create a file named **`AutoHealHelper.ts`** inside the `helpers` folder.

**File**: `helpers/AutoHealHelper.ts`

```typescript
import { WebDriver } from 'selenium-webdriver';
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';

export class AutoHealHelper {
  private static instance: AutoHealLocator | null = null;

  static getAutoHeal(driver: WebDriver): AutoHealLocator {
    if (!this.instance) {
      this.instance = AutoHealLocator.builder()
        .withSeleniumDriver(driver)
        .withAIProvider('gemini')  // Change to: 'openai', 'groq', 'claude', or 'deepseek'
        .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
        .build();
      console.log('✅ AutoHeal initialized');
    }
    return this.instance;
  }

  static reset(): void {
    if (this.instance) {
      this.instance.shutdown();
      this.instance = null;
    }
  }

  static generateReports(outputDir: string = './autoheal-reports'): void {
    if (this.instance) {
      this.instance.shutdown(outputDir);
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
}
```

**How to create**:
1. Right-click on `helpers` folder → New File
2. Name it: `AutoHealHelper.ts`
3. Copy the entire code above and paste it
4. Save the file

**What this does**: Creates a singleton that manages AutoHeal throughout your tests.

**Verify**: You should see `helpers/AutoHealHelper.ts` in your project.

---

## 📄 Step 9: Create LoginPage Class (2 minutes)

### What is this?
This is a "Page Object" - it represents the login page and its elements.

### Action:
Create a file named **`LoginPage.ts`** inside the `pages` folder.

**File**: `pages/LoginPage.ts`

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

  async goto(): Promise<void> {
    await this.driver.get('https://www.saucedemo.com');
  }

  async getUsernameInput(): Promise<WebElement> {
    return await this.autoHeal.findElement('user-name', 'Username input field');
  }

  async getPasswordInput(): Promise<WebElement> {
    return await this.autoHeal.findElement('password', 'Password input field');
  }

  async getLoginButton(): Promise<WebElement> {
    return await this.autoHeal.findElement('login-button', 'Login button');
  }

  async login(username: string, password: string): Promise<void> {
    const usernameInput = await this.getUsernameInput();
    const passwordInput = await this.getPasswordInput();
    const loginButton = await this.getLoginButton();

    await usernameInput.sendKeys(username);
    await passwordInput.sendKeys(password);
    await loginButton.click();
  }
}
```

**How to create**:
1. Right-click on `pages` folder → New File
2. Name it: `LoginPage.ts`
3. Copy the entire code above and paste it
4. Save the file

**What this does**: Defines how to interact with the login page (find fields, click buttons, etc.)

**Verify**: You should see `pages/LoginPage.ts` in your project.

---

## 📄 Step 10: Create InventoryPage Class (2 minutes)

### What is this?
Another "Page Object" - represents the inventory/products page.

### Action:
Create a file named **`InventoryPage.ts`** inside the `pages` folder.

**File**: `pages/InventoryPage.ts`

```typescript
import { WebDriver, WebElement } from 'selenium-webdriver';
import { AutoHealHelper } from '../helpers/AutoHealHelper';

export class InventoryPage {
  private driver: WebDriver;
  private autoHeal: any;

  constructor(driver: WebDriver) {
    this.driver = driver;
    this.autoHeal = AutoHealHelper.getAutoHeal(driver);
  }

  async getPageTitle(): Promise<WebElement> {
    return await this.autoHeal.findElement('.title', 'Products page title');
  }

  async getTitleText(): Promise<string> {
    const titleElement = await this.getPageTitle();
    return await titleElement.getText();
  }

  async addProductToCart(productName: string): Promise<void> {
    const addToCartButton = await this.autoHeal.findElement(
      `[data-test="add-to-cart-${productName}"]`,
      `Add to cart button for ${productName}`
    );
    await addToCartButton.click();
  }

  async getCartItemCount(): Promise<number> {
    const cartBadge = await this.autoHeal.findElement(
      '.shopping_cart_badge',
      'Shopping cart badge'
    );
    const text = await cartBadge.getText();
    return parseInt(text || '0', 10);
  }
}
```

**How to create**:
1. Right-click on `pages` folder → New File
2. Name it: `InventoryPage.ts`
3. Copy the entire code above and paste it
4. Save the file

**What this does**: Defines how to interact with the products page.

**Verify**: You should see `pages/InventoryPage.ts` in your project.

---

## 🧪 Step 11: Create Test File (2 minutes)

### What is this?
This is your actual test that uses AutoHeal to test the login functionality.

### Action:
Create a file named **`login.spec.ts`** inside the `tests` folder.

**File**: `tests/login.spec.ts`

```typescript
import { Builder, WebDriver } from 'selenium-webdriver';
import { expect } from 'chai';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { AutoHealHelper } from '../helpers/AutoHealHelper';
import * as dotenv from 'dotenv';

dotenv.config();

describe('Login Tests with AutoHeal', () => {
  let driver: WebDriver;
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  before(async function() {
    this.timeout(30000);
    driver = await new Builder().forBrowser('chrome').build();
    await driver.manage().window().maximize();
  });

  beforeEach(async function() {
    this.timeout(30000);
    loginPage = new LoginPage(driver);
    inventoryPage = new InventoryPage(driver);
    await loginPage.goto();
  });

  afterEach(async function() {
    const metrics = AutoHealHelper.getMetrics();
    if (metrics) {
      console.log('\n📊 AutoHeal Cache Metrics:');
      console.log(`   Hit Rate: ${(metrics.hitRate * 100).toFixed(2)}%`);
      console.log(`   Total Entries: ${metrics.totalEntries}`);
      console.log(`   Hits: ${metrics.hitCount}, Misses: ${metrics.missCount}`);
    }
  });

  after(async function() {
    this.timeout(10000);
    AutoHealHelper.generateReports();

    if (driver) {
      await driver.quit();
    }
    AutoHealHelper.reset();
  });

  it('should login successfully', async function() {
    this.timeout(60000);

    await loginPage.login('standard_user', 'secret_sauce');
    await driver.sleep(1000);

    const titleText = await inventoryPage.getTitleText();
    expect(titleText).to.equal('Products');
  });

  it('should add product to cart', async function() {
    this.timeout(60000);

    await loginPage.login('standard_user', 'secret_sauce');
    await driver.sleep(1000);

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await driver.sleep(500);

    const count = await inventoryPage.getCartItemCount();
    expect(count).to.equal(1);
  });
});
```

**How to create**:
1. Right-click on `tests` folder → New File
2. Name it: `login.spec.ts`
3. Copy the entire code above and paste it
4. Save the file

**What this does**: Runs 2 tests - one for login, one for adding items to cart.

**Verify**: You should see `tests/login.spec.ts` in your project.

---

## 📁 Step 12: Verify Your Folder Structure (30 seconds)

### Your project should now look exactly like this:

```
my-autoheal-project/
├── helpers/
│   └── AutoHealHelper.ts          ✅
├── pages/
│   ├── LoginPage.ts               ✅
│   └── InventoryPage.ts           ✅
├── tests/
│   └── login.spec.ts              ✅
├── node_modules/                  ✅ (created by npm install)
├── .env                           ✅ (has your API key)
├── package.json                   ✅
├── package-lock.json              ✅ (created by npm install)
└── tsconfig.json                  ✅
```

**Count check**: You should have:
- ✅ 3 folders (helpers, pages, tests) + node_modules
- ✅ 4 code files (.ts files)
- ✅ 4 config files (.env, package.json, package-lock.json, tsconfig.json)

---

## 🚀 Step 13: Run Your Tests! (1 minute)

### Action:
In your terminal, run:

```bash
npm test
```

**What will happen**:
1. Chrome browser will open automatically
2. Navigate to https://www.saucedemo.com
3. AutoHeal will find the login fields
4. Enter username and password
5. Click login button
6. Verify login success
7. Add product to cart
8. Verify cart count
9. Close browser
10. Generate reports

**Expected output**:
```
✅ AutoHeal initialized
  Login Tests with AutoHeal
    ✓ should login successfully (5234ms)
    ✓ should add product to cart (3421ms)

  2 passing (12s)

📊 HTML Report generated: autoheal-reports/AutoHeal_*_Report.html
```

---

## 📊 Step 14: View Your Reports (1 minute)

### Action:
After tests finish, you'll see a new folder: `autoheal-reports/`

**Open the HTML report**:
1. Find the `autoheal-reports` folder
2. Open the HTML file (ends with `_Report.html`)
3. It will open in your browser

**What you'll see**:
- Summary statistics
- Each selector used
- Success/failure rates
- AI healing details (if any)
- Performance metrics

---

## 🎉 Success! You Did It!

If your tests passed, **congratulations!** You've successfully:

✅ Created a complete AutoHeal project from scratch
✅ Installed all dependencies
✅ Configured your API key
✅ Created helper classes and page objects
✅ Written and ran automated tests
✅ Generated AutoHeal reports

---

## 🔧 Troubleshooting

### Test failed with "Cannot find module"?
```bash
# Reinstall everything
rm -rf node_modules package-lock.json
npm install
```

### Chrome didn't open?
- Make sure Chrome browser is installed
- Update ChromeDriver: `npm install chromedriver@latest`

### API key error?
- Check `.env` file exists
- Verify API key is correct (no extra spaces)
- Make sure you got the key from: https://makersuite.google.com/app/apikey

### TypeScript errors?
```bash
# Check TypeScript compilation
npx tsc --noEmit
```

---

## 📚 What You Created

| File | What It Does |
|------|--------------|
| **package.json** | Lists all packages your project needs |
| **tsconfig.json** | Configures TypeScript compiler |
| **.env** | Stores your secret API key |
| **helpers/AutoHealHelper.ts** | Manages AutoHeal singleton |
| **pages/LoginPage.ts** | Interacts with login page |
| **pages/InventoryPage.ts** | Interacts with products page |
| **tests/login.spec.ts** | Your actual tests |

## 🤔 Common Questions Answered

### Q: Can I use a different AI provider?
**A: Yes!** AutoHeal supports multiple providers:
- **Google Gemini** → Change `.env` to use `GEMINI_API_KEY`
- **OpenAI** → Change `.env` to use `OPENAI_API_KEY`
- **Groq** → Change `.env` to use `GROQ_API_KEY`
- **Claude** → Change `.env` to use `CLAUDE_API_KEY`
- **DeepSeek** → Change `.env` to use `DEEPSEEK_API_KEY`

And update `AutoHealHelper.ts`:
```typescript
.withAIProvider('openai')  // or 'groq', 'claude', 'deepseek'
```

### Q: Why do I need both Mocha and Chai?
**A: They do different jobs!**
- **Mocha** = Test Runner (provides `describe()`, `it()`, `before()`, `after()`)
- **Chai** = Assertions (provides `expect()` to check results)

They work together:
```typescript
describe('My Test', () => {        // ← Mocha
  it('should equal 5', () => {     // ← Mocha
    expect(2 + 3).to.equal(5);     // ← Chai
  });
});
```

### Q: Can I use a different test framework?
**A: Yes!** You can use:
- **Jest** (all-in-one - test runner + assertions)
- **Jasmine** (similar to Mocha)
- **Vitest** (modern, fast)

But Mocha + Chai is the most popular for Selenium tests.

### Q: Why TypeScript instead of JavaScript?
**A: Benefits:**
- ✅ Better IDE autocomplete
- ✅ Catch errors before running
- ✅ Better refactoring support
- ✅ Industry standard for test automation

But you CAN use plain JavaScript if you prefer!

---

## 🚀 Next Steps

1. ✅ Try breaking a selector to see healing in action
2. ✅ Add more tests
3. ✅ Explore the generated reports
4. ✅ Read the full [README.md](README.md) for advanced features

---

## 💡 Quick Reference

**Run tests**:
```bash
npm test
```

**Install new packages**:
```bash
npm install package-name
```

**Check TypeScript**:
```bash
npx tsc --noEmit
```

**Update ChromeDriver**:
```bash
npm install chromedriver@latest
```

---

**Congratulations! You're now an AutoHeal user!** 🎉

**Questions?** Check [README.md](README.md) or [TROUBLESHOOTING](README.md#-troubleshooting) section.
