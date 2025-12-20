# 👋 Welcome to AutoHeal Selenium TypeScript Demo!

This project demonstrates the `@sdetsanjay/autoheal-locator` npm package for AI-powered self-healing Selenium tests.

---

## 🎯 Choose Your Path

### 🚀 I Want to Run the Demo (Quickest)
**Time**: 5 minutes

1. Install ALL dependencies: `npm install` (installs everything - no separate installs needed!)
2. Get a free API key: https://makersuite.google.com/app/apikey
3. Add key to `.env` file: `GEMINI_API_KEY=your_key_here`
4. Run tests: `npm test`
5. View reports: Open `autoheal-reports/*.html`

**Read**: [Quick Start Section](README.md#-quick-start) in README

💡 **Tip**: `npm install` installs everything including `dotenv`, `selenium-webdriver`, and all TypeScript tools. No separate commands needed!

---

### 🏗️ I Want to Implement in My Own Project
**Time**: 15-30 minutes

1. **Quick Version**: Read [QUICK_START.md](QUICK_START.md)
2. **Detailed Version**: Read [Implementing in Your Own Project](README.md#-implementing-in-your-own-project) in README
3. **Step-by-Step Checklist**: Use [CHECKLIST.md](CHECKLIST.md)
4. **Dependency Info**: See [DEPENDENCIES.md](DEPENDENCIES.md) for what's included

💡 **Note**: Installing `@sdetsanjay/autoheal-locator` is the only required command. Check [DEPENDENCIES.md](DEPENDENCIES.md) for details on what else you might need.

---

### 📚 I Want to Understand Everything
**Time**: 30-60 minutes

Read in this order:
1. [README.md](README.md) - Complete documentation (22KB, ~900 lines)
2. [IMPLEMENTATION_NOTES.md](IMPLEMENTATION_NOTES.md) - Technical details
3. [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - What was implemented

---

## 📖 Documentation Overview

| Document | Purpose | Time to Read |
|----------|---------|--------------|
| **START_HERE.md** | This file - navigation guide | 2 min |
| **README.md** | Complete documentation & guide | 20-30 min |
| **QUICK_START.md** | Fast implementation guide | 5 min |
| **CHECKLIST.md** | Implementation verification | 10 min |
| **DEPENDENCIES.md** | What gets installed automatically | 5 min |
| **IMPLEMENTATION_NOTES.md** | Technical implementation details | 15 min |
| **IMPLEMENTATION_SUMMARY.md** | Overview of what's included | 5 min |

---

## ⚡ Super Quick Overview

### What is AutoHeal?
AI-powered test automation that automatically fixes broken element selectors when your UI changes.

### How does it work?
```typescript
// Instead of this:
const element = await driver.findElement(By.id('username'));

// You write this:
const element = await autoHeal.findElement('username', 'Username input field');
```

If the selector breaks, AI analyzes the page and finds the element using your description!

### What do I need?
1. ✅ Node.js 16+
2. ✅ An AI API key (Google Gemini is free)
3. ✅ 5 minutes to set up

---

## 🎁 What's Included in This Project

### Working Demo Application
- ✅ Login page tests
- ✅ Inventory page tests
- ✅ AutoHeal integration examples
- ✅ Report generation

### Helper Classes
- ✅ `AutoHealHelper.ts` - Singleton pattern wrapper
- ✅ `LoginPage.ts` - Example page object
- ✅ `InventoryPage.ts` - Example page object

### Configuration
- ✅ `.env.example` - All 6 AI providers configured
- ✅ `tsconfig.json` - TypeScript configuration
- ✅ `package.json` - All dependencies

### Comprehensive Documentation
- ✅ 5 markdown files covering everything
- ✅ Code examples you can copy
- ✅ Step-by-step guides
- ✅ Troubleshooting tips

---

## 🤖 Supported AI Providers

| Provider | Cost | Get Key |
|----------|------|---------|
| **Google Gemini** ⭐ | ~$0.0001/healing | [Get Key](https://makersuite.google.com/app/apikey) |
| **OpenAI** | Variable | [Get Key](https://platform.openai.com/api-keys) |
| **Anthropic Claude** | Variable | [Get Key](https://console.anthropic.com/) |
| **DeepSeek** | Low cost | [Get Key](https://platform.deepseek.com/) |
| **Grok** | Variable | [Get Key](https://console.x.ai/) |
| **Groq** | Fast | [Get Key](https://console.groq.com/) |

⭐ = Recommended for beginners

---

## 🎯 Common Questions

### "How much does this cost?"
With Google Gemini: ~$0.0001 per healing (~$0.10/month for 1000 healings). Cached selectors cost $0.

### "Do I need to change my existing tests?"
Minimal changes - just replace `driver.findElement()` with `autoHeal.findElement()`.

### "What if I don't want to use AI?"
Original selectors still work! AI only activates when selectors break.

### "Can I use this in CI/CD?"
Yes! JSON reports are perfect for CI/CD integration and tracking metrics.

### "Which AI provider should I use?"
Start with Google Gemini - it's fast, cheap, and has a free tier.

---

## 🚀 Next Steps

### For Demo Users:
1. Run `npm test` and see it work
2. Break a selector intentionally to see healing
3. Review the generated reports
4. Try different healing strategies

### For Integration Users:
1. Follow [QUICK_START.md](QUICK_START.md)
2. Use [CHECKLIST.md](CHECKLIST.md) to verify
3. Monitor reports and optimize
4. Share with your team

---

## 🔧 Recent Fixes Applied

The following fixes were applied to `login.simple.spec.ts` to get it working:

### 1. Added dotenv Configuration
```typescript
import * as dotenv from 'dotenv';
dotenv.config();
```
This loads environment variables (like API keys) from the `.env` file.

### 2. Installed Missing Dependency
```bash
npm install dotenv
```
Required to read `.env` file for API keys.

### 3. Updated ChromeDriver Version
```bash
npm uninstall chromedriver && npm install --save-dev chromedriver@latest
```
Updated from v119 to v143 to match Chrome browser version (143.0.7499.169).

### 4. Fixed WebDriver Setup
Updated to use ES module syntax for adding chromedriver to PATH:
```typescript
const path = await import('path');
const { fileURLToPath } = await import('url');
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const chromedriverPath = path.join(__dirname, '..', 'node_modules', 'chromedriver', 'lib', 'chromedriver');
process.env.PATH = chromedriverPath + path.delimiter + process.env.PATH;
```

### 5. Fixed findElement Calls
Removed incorrect `driver` parameter:
```typescript
// ❌ Before (incorrect)
const username = await autoheal.findElement(driver, 'user-name', 'Username input');

// ✅ After (correct)
const username = await autoheal.findElement('user-name', 'Username input');
```

### Running Both Test Files
```bash
# Run all tests (recommended)
npm test

# Run both login tests specifically
npx mocha --require ts-node/register tests/login.simple.spec.ts tests/login.spec.ts --timeout 120000

# Run with pattern matching
npx mocha --require ts-node/register 'tests/login*.spec.ts' --timeout 120000
```

---

## 📞 Need Help?

### Quick Issues:
- **Can't install?** → Run `npm install @sdetsanjay/autoheal-locator`
- **API error?** → Check API key in `.env` file
- **No healing?** → Verify element description is descriptive
- **No reports?** → Check `AutoHealHelper.generateReports()` is called
- **ChromeDriver version mismatch?** → Run `npm install --save-dev chromedriver@latest`

### Detailed Help:
- Read [Troubleshooting](README.md#-troubleshooting) in README
- Check examples in `pages/` and `tests/` folders
- Review [IMPLEMENTATION_NOTES.md](IMPLEMENTATION_NOTES.md)

---

## 🎓 Learning Path (Recommended)

1. **5 min** - Read this file (START_HERE.md)
2. **5 min** - Run the demo (`npm test`)
3. **5 min** - Review generated reports
4. **10 min** - Read [QUICK_START.md](QUICK_START.md)
5. **15 min** - Implement in your project
6. **30 min** - Read full [README.md](README.md) for advanced features

**Total: ~70 minutes to master AutoHeal**

---

## 🌟 Key Benefits

- ✅ **60-80% less test maintenance**
- ✅ **Self-healing tests** that adapt to UI changes
- ✅ **Smart caching** reduces costs to near-zero
- ✅ **Comprehensive reports** track everything
- ✅ **Multiple AI providers** - choose what fits
- ✅ **Easy integration** - minimal code changes

---

## 📦 Package Information

- **NPM Package**: [@sdetsanjay/autoheal-locator](https://www.npmjs.com/package/@sdetsanjay/autoheal-locator)
- **Version**: 1.0.1
- **GitHub**: [SanjayPG/autoheal-locator-js](https://github.com/SanjayPG/autoheal-locator-js)
- **License**: MIT

---

## 🎉 Ready to Start?

Choose your path above and dive in!

**Questions?** Everything is documented - just find the right guide!

**Happy Testing!** 🚗
