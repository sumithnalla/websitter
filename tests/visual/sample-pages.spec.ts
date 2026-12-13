import { expect, test } from '@playwright/test';

const samples = [
  { path: '/google-ads-agency-in-hyderabad/', name: 'google-ads-agency' },
  { path: '/digital-marketing-agency-in-hyderabad/', name: 'digital-marketing-hub' },
  { path: '/packages/google-ads-packages/', name: 'google-ads-packages' },
  { path: '/digital-marketing-for-real-estate-in-hyderabad/', name: 'real-estate-marketing' },
  { path: '/digital-marketing-agency-in-hitech-city/', name: 'hitech-city' },
  { path: '/privacy-policy/', name: 'privacy-policy' },
  { path: '/blog/google-ads-budget-planning-guide/', name: 'google-ads-budget-guide' },
];

for (const sample of samples) {
  test(`${sample.name} sample renders with page-specific metadata`, async ({ page }) => {
    await page.goto(sample.path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://websitter.in${sample.path}`);
    await page.evaluate(() => document.fonts.ready);
    const width = page.viewportSize()?.width ?? 'viewport';
    await expect(page).toHaveScreenshot(`${sample.name}-${width}.png`, {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0,
    });
  });
}

test('sample page contact action opens the existing enquiry form', async ({ page }) => {
  await page.goto('/google-ads-agency-in-hyderabad/');
  await page.getByRole('banner').getByRole('button', { name: 'Discuss a campaign' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('Tell us a little about what you need.')).toBeVisible();
});
