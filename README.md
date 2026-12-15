# Playwright Capstone Project

This is my capstone project for the Playwright training. I built an automation framework to test the e-commerce website [automationexercise.com](https://automationexercise.com/).

## What I automated

- User registration, login and logout
- Searching for products
- Adding and removing items from cart
- Full checkout flow with payment
- Contact Us form
- Accessibility check using axe-core
- Visual regression testing (screenshot comparison)
- Network mocking (intercepting API calls)

## Tools used

- Playwright with TypeScript
- axe-core for accessibility testing
- HTML Reporter for viewing results

## Project structure

```
pages/           -> page object classes (one per page)
fixtures/        -> custom fixtures that give page objects to tests
tests/           -> all test files
utils/           -> helper functions like random email generator
testdata/        -> test data stored in json files
reports/         -> html reports (created when you run tests)
```

## Setup

Make sure you have Node.js installed, then:

```
npm install
npx playwright install
```

## Running tests

```
npm test                    # run all tests
npm run test:chromium       # only chromium
npm run test:firefox        # only firefox
npm run test:headed         # run with browser visible
npm run report              # open the html report
```

## Notes

- The visual test creates a baseline screenshot the first time. After that it compares against that baseline. If the site changes you can update it with `npx playwright test --update-snapshots`
- The website sometimes has ads that cover elements on the page, so I added ad blocking in the fixtures to handle that
- Tests are set to retry 2 times because the site can be flaky sometimes (its a free testing site)
- Screenshots are captured on test failure and traces are saved on first retry, you can view traces with `npx playwright show-trace`

## What I learned

- How to structure a framework using Page Object Model
- How custom fixtures work in Playwright
- How to handle flaky elements and ads on external sites
- How to intercept network requests and return fake data
- How to run accessibility scans with axe-core
- How visual regression testing works with screenshot comparison
