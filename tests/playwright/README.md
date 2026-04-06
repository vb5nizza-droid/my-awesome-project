Playwright tests for EPAM site

This directory contains Playwright test(s) created by the automation agent.

Test: epam-client-work.spec.ts - navigates to EPAM homepage, opens Services menu, clicks Explore Our Client Work and asserts that "Client Work" text is visible.

To run locally:
1. Install Playwright: npm i -D @playwright/test
2. Run tests: npx playwright test tests/playwright/epam-client-work.spec.ts
