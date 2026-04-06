import { test, expect } from '@playwright/test';

// Test: Navigate EPAM site -> Services -> Explore Our Client Work -> verify "Client Work" text

test.describe('EPAM Client Work navigation', () => {
  test('should navigate to Client Work page from Services menu', async ({ page }) => {
    // Navigate to EPAM home page
    await page.goto('https://www.epam.com/');

    // Click Services in the header
    const services = page.getByRole('link', { name: /Services/i });
    if (await services.count() > 0) {
      await services.first().click();
    } else {
      await page.locator('text=Services').first().click();
    }

    // Wait for possible navigation/menu
    await page.waitForLoadState('networkidle');

    // Click "Explore Our Client Work"
    const explore = page.getByRole('link', { name: /Explore our client work/i });
    if (await explore.count() > 0) {
      await explore.first().click();
    } else {
      const alt = page.locator('a:has-text("Client Work")');
      await alt.first().click();
    }

    // Assert that "Client Work" text is visible
    await expect(page.getByText('Client Work')).toBeVisible({ timeout: 5000 });
  });
});