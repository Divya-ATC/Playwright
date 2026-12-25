# Playwright Automation Practice

A collection of Playwright + TypeScript practice tests covering browser/context basics, test annotations, and tests recorded with Playwright Codegen.

## Project Structure

```text
.
├── .github/workflows/
│   └── playwright.yml                    # GitHub Actions CI workflow (runs on main/master)
├── .vscode/
│   └── settings.json                     # Code Runner config (uses local npx ts-node)
├── tests/
│   ├── 01_Playwrite_basics/
│   │   ├── 01_example.spec.ts            # Basic Playwright test (@Smoke tag)
│   │   ├── 02_multiple.context.ts        # Standalone script with multiple browser contexts
│   │   ├── 03_Normal_pw.ts               # Standalone Playwright launch/close script
│   │   ├── 04_tta_verify.spec.ts         # Navigation test for sdet.live
│   │   ├── 05_TTA_Cart_Codgen.spec.ts    # Codegen test for TTACart invalid login
│   │   └── Practise_TTA_Codegen_Loginpage.spec.ts # Codegen test for TTACart login
│   └── 02_Test_Annotations/
│       └── 06_TTA_Annotation.spec.ts     # Examples of skip, fail, fixme, and slow annotations
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Setup

```powershell
npm install
npx playwright install
```

This repository pins `typescript` to version 5 alongside `ts-node` and sets `"module": "commonjs"` in `tsconfig.json` so standalone `.ts` scripts run cleanly on Node.js with `npx ts-node` (and VS Code / Antigravity Code Runner).

## Running Tests & Scripts

Run the Playwright test suite (Chromium):

```powershell
npx playwright test
```

Useful Playwright flags:

```powershell
# Run a specific test file
npx playwright test tests/01_Playwrite_basics/04_tta_verify.spec.ts

# Run in headed mode (show browser window)
npx playwright test --headed

# Filter by tag
npx playwright test --grep @Smoke

# Open the interactive UI mode
npx playwright test --ui

# View the HTML test report
npx playwright show-report
```

Run standalone TypeScript scripts (non-`.spec.ts` files):

```powershell
npx ts-node tests/01_Playwrite_basics/02_multiple.context.ts
npx ts-node tests/01_Playwrite_basics/03_Normal_pw.ts
```

## Playwright Codegen

Use Playwright Codegen to record browser interactions and automatically generate TypeScript test code:

```powershell
# Open Codegen with a blank browser
npx playwright codegen

# Open Codegen directly at a URL (e.g., TTACart practice app)
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/

# Save the generated test directly to a file
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/ -o tests/01_Playwrite_basics/example.spec.ts
```

### Codegen Practice Tests

- `tests/01_Playwrite_basics/05_TTA_Cart_Codgen.spec.ts` — Recorded flow testing invalid credentials on the TTACart login page.
- `tests/01_Playwrite_basics/Practise_TTA_Codegen_Loginpage.spec.ts` — Recorded login flow against the TTACart demo app.

## CI

GitHub Actions (`.github/workflows/playwright.yml`) automatically installs dependencies, installs Playwright browsers, runs `npx playwright test`, and uploads the `playwright-report/` artifact on pushes and pull requests to `main` or `master`.
