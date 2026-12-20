# Playwright UI verification

Use Playwright after a UI change to check the rendered interface in Chromium. Keep a focused regression test for the reported behavior, then check the relevant mobile and desktop viewports.

## Install Chromium once

The repository uses `playwright-core` from `apps/server`. Install its matching Chromium build from the repository root:

```bash
npx playwright-core install chromium
```

The browser cache is local to the machine. If Chromium is absent, the existing layout test skips itself; install the browser before treating that skip as a successful browser check.

## Run the existing browser layout test

```bash
npx vitest run apps/web/src/features/chat/chatWrap.test.ts
```

This test uses real Chromium layout at 320px, 390px, and 1280px. It checks that long messages, code, tables, and tool output do not overflow, and that code blocks wrap while preserving their text.

## Verify a UI change

1. Add a focused Vitest regression test before changing the UI. Cover the user action, expected state, and accessible label or visible result.
2. Run that test first. Confirm that it fails for the reported behavior.
3. Implement the smallest fix and run the focused test again.
4. Use Playwright with the real app at the narrowest relevant phone viewport and a desktop viewport. Common widths are 390px and 1280px; include 320px when narrow layouts matter.
5. Exercise the full interaction: open the relevant screen, use the control, check the resulting view, and try keyboard input when the feature supports it.
6. Fail the browser check on uncaught page errors or unexpected console errors. Inspect failed API requests; ignore only expected requests documented by the test setup.
7. Check layout for horizontal overflow and verify that controls remain visible, reachable, and labeled at both viewport sizes.

For deterministic UI tests, mock API responses at the network boundary and keep the tested components real. Do not use a screenshot alone as proof: assert the resulting state and interactions too.

## Test shape

Use `playwright-core` inside Vitest when a browser assertion belongs in the repository test suite:

```ts
import { chromium } from 'playwright-core';
import { expect } from 'vitest';

const browser = await chromium.launch({
  executablePath: chromium.executablePath(),
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const pageErrors: string[] = [];
page.on('pageerror', (error) => pageErrors.push(error.message));
try {
  await page.goto(url);
  await page.getByRole('button', { name: 'Open files' }).click();
  expect(await page.getByRole('heading', { name: 'Files' }).isVisible()).toBe(true);
  expect(pageErrors).toEqual([]);
} finally {
  await page.close();
  await browser.close();
}
```

Import `expect` from Vitest and `chromium` from `playwright-core`. Use accessible roles and names for actions, and test mobile and desktop in separate pages or parameterized cases.
