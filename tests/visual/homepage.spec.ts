import { expect, test } from '@playwright/test';

test('homepage keeps its approved appearance', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const pageHeight = await page.evaluate(() => document.body.scrollHeight);
  const viewportHeight = page.viewportSize()?.height ?? 900;

  // Trigger the existing reveal-on-scroll sections before taking a full-page image.
  for (let y = 0; y < pageHeight; y += viewportHeight * 0.75) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);

  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0,
  });
});

test('static homepage hydrates without mismatch warnings', async ({ page }) => {
  const hydrationWarnings: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'warning' && /hydration|did not match|server html/i.test(message.text())) {
      hydrationWarnings.push(message.text());
    }
  });
  page.on('pageerror', (error) => {
    if (/hydration|did not match|server html/i.test(error.message)) hydrationWarnings.push(error.message);
  });

  await page.goto('/');
  await page.waitForTimeout(1000);
  expect(hydrationWarnings).toEqual([]);
});

test('manifest route includes its own prerendered metadata', async ({ page }) => {
  await page.goto('/services/');
  await expect(page).toHaveTitle('Digital Services for Growing Businesses');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://websitter.in/services/');
  await expect(page.locator('h1')).toContainText('Digital Services');
});
