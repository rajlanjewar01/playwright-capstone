# Playwright Capstone Project

This is my capstone project for the Playwright training. I built an automation framework with Playwright and TypeScript to test the e-commerce website [automationexercise.com](https://automationexercise.com/).

## Test cases

| Test case | File |
|-----------|------|
| Register a new user, logout and login again | `tests/auth.spec.ts` |
| Search products (data driven: top, jeans, dress) | `tests/product-search.spec.ts` |
| Add products to cart and remove them | `tests/cart.spec.ts` |
| Checkout, place an order and validate the order is placed | `tests/checkout.spec.ts` |
| Validate and submit the Contact Us form | `tests/contactus.spec.ts` |
| Mock the products API and block images (network interception) | `tests/network-mock.spec.ts` |
| Accessibility check of the homepage with axe-core | `tests/accessibility.spec.ts` |
| Visual regression check of the homepage | `tests/visual.spec.ts` |

All test cases run on **Chromium** and **Firefox**.

## Tools used

- Playwright with TypeScript
- @axe-core/playwright for accessibility testing
- Playwright HTML reporter, screenshots, videos and Trace Viewer

## Project structure

```
config/          -> environment settings (base URL, timeouts, retries, workers)
pages/           -> page object classes (one per page)
fixtures/        -> custom fixtures that create the page objects and block ads
tests/           -> test files, one per feature
utils/           -> helper functions and types (random email, UserDetails)
testdata/        -> test data in json files
reports/         -> html execution report
playwright.config.ts -> playwright config, reads values from config/
.vscode/mcp.json -> Playwright MCP server for GitHub Copilot (VS Code)
.mcp.json        -> Playwright MCP server for Claude Code
```

## Framework design

### Page Object Model
Every page has its own class in `pages/`. The class keeps the locators as `readonly` fields and has methods for actions like `login()`, `addProductToCart()` or `placeOrder()`. The tests only call these methods and do the assertions, so if a locator changes I only update it in one place.

### Custom fixtures
`fixtures/test-fixtures.ts` extends the Playwright `test`. It gives every test ready-made page objects (`homePage`, `loginPage`, `cartPage`, ...), so tests don't need to create them with `new`. It also overrides `page` to block ad and tracking requests, because the ads on the site cover buttons and make tests flaky.

### Locator strategy
1. `data-qa` attributes first, e.g. `[data-qa="login-email"]`, because the site adds them for testing and they don't change with styling.
2. Role and text locators like `getByRole('link', { name: 'Place Order' })` when there is no `data-qa`.
3. Ids or CSS (`#cart_info_table`, `#search_product`) only when nothing else is available.
4. Products are found by their name (`filter({ hasText: 'Blue Top' })`) instead of position, so tests don't break if the product order changes.

### Synchronization
- No `waitForTimeout()` anywhere. Fixed waits are slow and still flaky.
- Assertions use web-first `expect(locator)` checks (`toBeVisible`, `toHaveText`, `toHaveCount`) that retry automatically until the timeout.
- After a click that opens a new page I use `page.waitForURL()`, which also waits for the page to finish loading. This was needed for the Contact Us form, because its submit script only works once the page is fully loaded.
- For pop-ups I wait for the element state, e.g. `cartModal.waitFor({ state: 'hidden' })`.

### Test data and data driven testing
All test data is kept in `testdata/*.json` (users, products, checkout/payment, contact form, mock API response), not in the tests or pages. The product search test is data driven: it loops over `searchTerms` in `products.json` and creates one test per search term. A unique email is generated for every registration with `generateRandomEmail()`.

### Configuration management
`config/env.config.ts` holds the base URL, timeouts, retries and workers. The base URL can be changed without touching code:

```
BASE_URL=https://another-env.com npm test
```

Retries are 1 locally and 2 when `CI` is set. Tests run on 1 worker because the free site returns "heavy load" errors when many browsers hit it at once.

### Network interception and mocking
The network test uses `page.route()` to return a fake response for `/api/productsList` from `testdata/mock-products.json`, and to block all images to check the products page still works without them.

### Accessibility testing
The accessibility test runs axe-core on the homepage and fails on critical or serious issues. The site already has three known issues (`button-name`, `color-contrast`, `link-name`), so they are excluded and the test catches new ones. The full axe result is attached to the HTML report.

### Visual regression testing
The visual test compares the homepage with a baseline screenshot in `tests/visual.spec.ts-snapshots/`. The image slider is masked because it changes every few seconds.

## One-time setup

```
npm install                  # install dependencies
npx playwright install       # download the Chromium and Firefox browsers
```

## Running tests

```
npm test                     # all tests, Chromium + Firefox, headless
npm run test:chromium        # Chromium only
npm run test:firefox         # Firefox only
npm run test:headed          # live mode: browsers open on screen
npm run test:ui              # Playwright UI mode: pick, run and watch tests step by step
```

## Run specific tests

```
npx playwright test tests/cart.spec.ts                    # one test file
npx playwright test -g "checkout"                         # tests whose title contains "checkout"
npx playwright test tests/auth.spec.ts --project=firefox  # one file one browser
npx playwright test tests/checkout.spec.ts --headed       # one file live mode
```

## Reports and snapshots

```
npm run report                  # open the HTML report from reports/
npm run test:update-snapshots   # re-create the visual baselines (run headless)
```

## Reporting and debugging

- HTML report is saved in `reports/`. Open it with `npm run report`.
- Long tests are split with `test.step()`, so the report shows which step failed.
- Screenshot is taken on failure, video is kept on failure.
- Trace is recorded on the first retry. Open it from the HTML report or with:

```
npx playwright show-trace test-results/<test-folder>/trace.zip
```

- To debug a single test step by step: `npx playwright test tests/cart.spec.ts --debug`

## AI assisted testing

I used an AI coding assistant (Claude Code) to review and refactor my first version of the framework. I checked and ran every change. Things that were improved:

- My `isLoggedIn()` used `isVisible()`, which doesn't wait, so the login test failed randomly. Replaced with web-first `expect()` assertions.
- My accessibility test only checked `toBeDefined()`, so it could never fail. Now it fails on new critical/serious issues.
- Removed `waitForTimeout()` and `try/catch` blocks that hid real failures.
- Found that Contact Us passed only by luck because the form was submitted before the page finished loading. Fixed with `waitForURL()`.
- Moved all test data to json files and added `config/` for environment settings.
- Some suggestions were not used: running tests in parallel caused "heavy load" errors on the site, so I kept 1 worker.

### Playwright MCP

The project includes the [Playwright MCP server](https://github.com/microsoft/playwright-mcp) (`@playwright/mcp`). It lets an AI assistant open a real browser, look at the page and click through it, so it can suggest locators and test steps based on the live site instead of guessing.

The server is already configured, so there's nothing to install by hand:

| Tool | Config file | How to start |
|------|-------------|--------------|
| GitHub Copilot (VS Code) | `.vscode/mcp.json` | Open `.vscode/mcp.json` and click **Start**, then use Copilot Chat in **Agent** mode |
| Claude Code | `.mcp.json` | Run `claude` in the project folder and approve the `playwright` server when asked |

`.mcp.json` uses `cmd /c npx` because Claude Code needs that to run `npx` on Windows. On macOS/Linux, change it to `"command": "npx"` with `"args": ["-y", "@playwright/mcp@0.0.87"]`.

**How to create a test with MCP**

1. Ask the assistant to explore the page, for example:
   > Use the Playwright MCP to open https://automationexercise.com, scroll to the footer and subscribe with an email address. Tell me which locators you used.
2. Ask it to turn the steps into a test that follows this framework:
   > Write a test for this in tests/subscription.spec.ts. Use the page objects from pages/ and the fixtures from fixtures/test-fixtures.ts, keep test data in testdata/, and use web-first expect() assertions.
3. Review the generated code before keeping it:
   - prefer `data-qa`, role or text locators over long CSS paths or `nth()` positions
   - no `waitForTimeout()`; use `expect(locator)` or `waitForURL()` instead
   - move hard-coded data to `testdata/` and new locators to a page object
   - run it on both browsers with `npm test` before committing

## Things covered

- structure a framework using Page Object Model
- custom fixtures work in Playwright
- web-first assertions instead of fixed waits
- handle flaky elements and ads on external sites
- intercept network requests and return fake data
- run accessibility scans with axe-core
- visual regression testing works with screenshot comparison
- debug failures with Trace Viewer, screenshots and videos
