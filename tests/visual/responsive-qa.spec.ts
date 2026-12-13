import { expect, test } from '@playwright/test';

const representativeRoutes = [
  '/',
  '/services/',
  '/about-us/',
  '/google-ads-agency-in-hyderabad/',
  '/digital-marketing-for-real-estate-in-hyderabad/',
  '/digital-marketing-agency-in-hitech-city/',
  '/blog/',
  '/blog/google-ads-budget-planning-guide/',
  '/privacy-policy/',
  '/faqs/',
];

test('representative pages have no horizontal overflow from 360px to 1440px', async ({ page }) => {
  for (const route of representativeRoutes) {
    await page.goto(route);
    await expect(page.locator('h1').first()).toBeVisible();
    for (const width of [360, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content, `${route} overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});

test('keyboard users can reach visible navigation controls', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const firstFocused = await page.evaluate(() => {
    const element = document.activeElement;
    if (!(element instanceof HTMLElement)) return null;
    const rect = element.getBoundingClientRect();
    return { tag: element.tagName, label: element.getAttribute('aria-label') || element.textContent?.trim(), visible: rect.width > 0 && rect.height > 0 };
  });
  expect(firstFocused).not.toBeNull();
  expect(firstFocused?.visible).toBe(true);
  await expect(page.locator('.websitter-bounce')).toHaveCSS('animation-name', 'none');
});
