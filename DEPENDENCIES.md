# 📦 Dependencies Overview

## What Gets Installed Automatically?

When you run `npm install` in this project, ALL dependencies are installed automatically. You don't need to install anything separately!

---

## Production Dependencies

These are installed with the project and needed at runtime:

```json
"dependencies": {
  "@sdetsanjay/autoheal-locator": "^1.0.1",
  "dotenv": "^16.3.1",
  "selenium-webdriver": "^4.15.0"
}
```

### @sdetsanjay/autoheal-locator (v1.0.1)
- **Purpose**: AI-powered self-healing element locator
- **What it does**: Automatically heals broken selectors using AI
- **Installation**: `npm install @sdetsanjay/autoheal-locator`
- **Status**: ✅ Already in package.json

### dotenv (v16.3.1)
- **Purpose**: Load environment variables from .env file
- **What it does**: Reads your API keys from .env file
- **Usage**: `import * as dotenv from 'dotenv'; dotenv.config();`
- **Status**: ✅ Already in package.json - **NO SEPARATE INSTALL NEEDED**

### selenium-webdriver (v4.15.0)
- **Purpose**: Selenium WebDriver for browser automation
- **What it does**: Controls Chrome browser for testing
- **Status**: ✅ Already in package.json

---

## Development Dependencies

These are used during development and testing:

```json
"devDependencies": {
  "@types/chai": "^5.2.3",
  "@types/mocha": "^10.0.0",
  "@types/node": "^20.0.0",
  "@types/selenium-webdriver": "^4.1.20",
  "chai": "^4.3.10",
  "chromedriver": "^119.0.0",
  "mocha": "^10.2.0",
  "ts-node": "^10.9.0",
  "typescript": "^5.2.0"
}
```

### TypeScript & Type Definitions
- **typescript** (v5.2.0): TypeScript compiler
- **@types/chai**: Type definitions for Chai assertions
- **@types/mocha**: Type definitions for Mocha test framework
- **@types/node**: Type definitions for Node.js
- **@types/selenium-webdriver**: Type definitions for Selenium

### Testing Framework
- **mocha** (v10.2.0): Test framework
- **chai** (v4.3.10): Assertion library
- **ts-node** (v10.9.0): Run TypeScript directly in Node.js

### Browser Automation
- **chromedriver** (v119.0.0): Chrome browser driver
  - ⚠️ **Note**: This should match your Chrome browser version
  - Update if needed: `npm install chromedriver@latest`

---

## Installation Commands

### For This Demo Project
```bash
# Install everything (recommended)
npm install
```

This installs:
- ✅ @sdetsanjay/autoheal-locator
- ✅ dotenv
- ✅ selenium-webdriver
- ✅ All dev dependencies (TypeScript, Mocha, Chai, etc.)

### For Your Own Project

**Step 1**: Install the AutoHeal package
```bash
npm install @sdetsanjay/autoheal-locator
```

This automatically installs:
- ✅ @sdetsanjay/autoheal-locator
- ✅ Its peer dependencies (if needed)

**Step 2**: Install dotenv (if not already installed)
```bash
npm install dotenv
```

**Step 3**: Install Selenium (if not already installed)
```bash
npm install selenium-webdriver
```

**Optional**: Install TypeScript types
```bash
npm install --save-dev @types/selenium-webdriver @types/node
```

---

## What You DON'T Need to Install Separately

❌ **dotenv** - Already in dependencies (this project)
❌ **selenium-webdriver** - Already in dependencies (this project)
❌ **TypeScript types** - Already in devDependencies (this project)
❌ **Mocha/Chai** - Already in devDependencies (this project)
❌ **ts-node** - Already in devDependencies (this project)

Just run `npm install` once, and everything is ready! 🎉

---

## Peer Dependencies

The `@sdetsanjay/autoheal-locator` package has optional peer dependencies:

```json
"peerDependencies": {
  "playwright": "^1.40.0",
  "selenium-webdriver": "^4.15.0"
},
"peerDependenciesMeta": {
  "playwright": { "optional": true },
  "selenium-webdriver": { "optional": true }
}
```

- **selenium-webdriver**: Required for Selenium tests (✅ included in this project)
- **playwright**: Only needed for Playwright tests (not used in this project)

Since this is a Selenium project, `selenium-webdriver` is already in dependencies. ✅

---

## Dependency Tree

```
Your Project
├── @sdetsanjay/autoheal-locator (AutoHeal functionality)
│   ├── axios (HTTP requests to AI APIs)
│   ├── dotenv (Environment variables - already in your deps)
│   └── lru-cache (Caching healed selectors)
├── dotenv (Load .env file)
├── selenium-webdriver (Browser automation)
└── Dev Dependencies
    ├── TypeScript (Compile TS to JS)
    ├── Mocha (Test framework)
    ├── Chai (Assertions)
    ├── ts-node (Run TS directly)
    ├── chromedriver (Chrome browser driver)
    └── @types/* (TypeScript type definitions)
```

---

## Version Compatibility

| Package | Minimum Version | Recommended | This Project |
|---------|----------------|-------------|--------------|
| **Node.js** | 16.0.0 | 18.x or 20.x | Any 16+ |
| **TypeScript** | 5.0 | 5.2+ | 5.2.0 |
| **selenium-webdriver** | 4.15.0 | 4.15+ | 4.15.0 |
| **@sdetsanjay/autoheal-locator** | 1.0.0 | 1.0.1+ | 1.0.1 |

---

## Updating Dependencies

### Update AutoHeal to Latest Version
```bash
npm update @sdetsanjay/autoheal-locator
```

### Update ChromeDriver to Match Your Chrome Version
```bash
npm install chromedriver@latest
```

### Update All Dependencies
```bash
npm update
```

### Check for Outdated Packages
```bash
npm outdated
```

---

## Common Issues

### Issue: "Cannot find module 'dotenv'"
**Solution**: This shouldn't happen! `dotenv` is in dependencies.
```bash
# Verify installation
npm list dotenv

# If missing, reinstall all dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Cannot find module '@sdetsanjay/autoheal-locator'"
**Solution**: Install the package
```bash
npm install @sdetsanjay/autoheal-locator
```

### Issue: ChromeDriver version mismatch
**Solution**: Update ChromeDriver to match your Chrome version
```bash
npm install chromedriver@latest
```

---

## Summary

✅ **One command installs everything**: `npm install`

✅ **No separate installs needed for**:
- dotenv (already in dependencies)
- selenium-webdriver (already in dependencies)
- TypeScript tools (already in devDependencies)

✅ **Only external requirement**: AI API key (get from provider)

✅ **Everything else is automated!**

---

**Last Updated**: 2025-12-17
**Package Version**: @sdetsanjay/autoheal-locator@1.0.1
