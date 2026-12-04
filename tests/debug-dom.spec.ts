import { test, expect } from '@playwright/test';

test('debug DOM structure', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3003');
  await page.waitForLoadState('networkidle');

  // Check step numbers
  const stepNumbers = await page.locator('#process .font-heading.text-display-lg.font-bold.text-accent').all();
  console.log('Step numbers found:', stepNumbers.length);
  for (const el of stepNumbers) {
    const color = await el.evaluate(e => window.getComputedStyle(e).color);
    console.log('  Color:', color);
  }

  // Check navbar structure
  const navbar = page.getByRole('navigation', { name: 'Main navigation' });
  const logoText = await navbar.locator('text=REY PULGO').count();
  console.log('Logo text count:', logoText);

  const linkLogo = await navbar.locator('a[href="#hero"]').allTextContents();
  console.log('Link text:', linkLogo);

  // Check mobile step numbers at mobile viewport
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await page.waitForLoadState('networkidle');

  const mobileSteps = await page.locator('#process .font-heading.text-display-lg.font-bold.text-accent').all();
  console.log('Mobile step numbers:', mobileSteps.length);
});