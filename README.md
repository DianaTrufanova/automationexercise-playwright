# automationexercise-playwright

[![Playwright Tests](https://github.com/DianaTrufanova/automationexercise-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/DianaTrufanova/automationexercise-playwright/actions/workflows/playwright.yml)

UI and API test automation for [automationexercise.com](https://automationexercise.com), a public practice e-commerce site.
Built with **Playwright** and **JavaScript**, runs in **GitHub Actions**.

## Tech stack

- Playwright Test (JavaScript, CommonJS)
- Page Object Model + custom fixtures
- @faker-js/faker for test data
- dotenv for configuration
- GitHub Actions for CI

## What is covered

**UI (tests/ui)**
- Login: valid credentials, wrong password, unknown user, logout
- Signup: new user registration (with "logged in" check), signup with an already registered email
- Products: product list, parametrized search, empty search result, product details
- Cart: empty cart, add one product, add several products, remove a product

**API (tests/api)**
- Products, brands, search, login verification, user details and update
- Negative cases: missing parameters (400), unknown user (404), unsupported methods (405)

## Getting started

```bash
git clone https://github.com/DianaTrufanova/automationexercise-playwright.git
cd automationexercise-playwright
npm ci
npx playwright install chromium
cp .env.example .env
```

## Running tests

```bash
npm test               # all tests
npm run test:ui        # UI tests only
npm run test:api       # API tests only
npm run test:smoke     # tests tagged @smoke
npm run report         # open the HTML report
```

Useful flags: `--headed` (visible browser), `--ui` (interactive mode), `--debug`.

## Project structure

```
tests/ui/         UI tests
tests/api/        API tests
pages/            Page Objects (BasePage, LoginPage, SignupPage, ProductsPage, CartPage)
fixtures/         custom Playwright fixtures
utils/            test data factory, API helpers
.github/workflows CI pipeline
```

## Design decisions

- **Page Object Model with a `BasePage`** holds shared header elements; each page class owns its locators and actions, assertions stay in tests.
- **Fixtures instead of setup code in tests.** `user` creates an account through the API and deletes it afterwards; `newUser` provides data for a registration done through the UI and cleans up after the test.
- **Isolated, unique test data.** Every test generates its own user with faker, so tests can run in parallel.
- **Locator strategy:** `data-qa` where available, then roles and text, CSS only where nothing better exists (data cells, icons).
- **API responses:** the site returns the real result in the `responseCode` field of the body, so API tests assert on it. Responses are parsed manually because the content type is not always JSON.
- **Ads** are blocked at the network level in the base fixture.

## Known limitations

- The tested site is public and sometimes unstable. From CI it occasionally returns an HTML placeholder instead of a page or JSON, which fails a whole run. Re-running the job usually helps.
- To reduce flakiness the project uses retries in CI, increased timeouts, and retries for user creation in the `user` fixture.

## Planned

- Checkout flow
- ESLint and Prettier
- Report publishing to GitHub Pages