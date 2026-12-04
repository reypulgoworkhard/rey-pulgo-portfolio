import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet-landscape', width: 1024, height: 768 },
  { name: 'tablet-portrait', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

test.describe('Responsive Layout Tests', () => {
  for (const viewport of viewports) {
    test.describe(`${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      test.beforeEach(async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto('http://localhost:3003');
        await page.waitForLoadState('networkidle');
      });

      test('should render full page without horizontal overflow', async ({ page }) => {
        // Check no horizontal scrollbar
        const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
        expect(bodyWidth).toBeLessThanOrEqual(viewport.width + 20); // Allow small tolerance
      });

      test('should display Hero section properly', async ({ page }) => {
        const hero = page.locator('#hero');
        await expect(hero).toBeVisible();

        const heroTitle = hero.locator('h1');
        await expect(heroTitle).toBeVisible();
      });

      test('should display About section properly', async ({ page }) => {
        const about = page.locator('#about');
        await expect(about).toBeVisible();
      });

      test('should display Services section properly', async ({ page }) => {
        const services = page.locator('#services');
        await expect(services).toBeVisible();

        // Check service cards are visible
        const serviceCards = services.locator('.grid > div');
        const count = await serviceCards.count();
        expect(count).toBeGreaterThan(0);
      });

      test('should display Process section with readable step numbers', async ({ page }) => {
        const process = page.locator('#process');
        await expect(process).toBeVisible();

        // Check step numbers are visible (should be orange/accent color)
        const stepNumbers = process.locator('.font-heading.text-display-lg.font-bold.text-accent');
        const count = await stepNumbers.count();
        expect(count).toBe(5); // 5 steps

        // Verify they have the correct color (text-accent = orange)
        for (let i = 0; i < count; i++) {
          const color = await stepNumbers.nth(i).evaluate(el =>
            window.getComputedStyle(el).color
          );
          // Should be orange (rgb(245, 93, 10) or similar)
          expect(color).toContain('245');
        }
      });

      test('should display Skills section properly', async ({ page }) => {
        const skills = page.locator('#skills');
        await expect(skills).toBeVisible();

        // Check skill categories
        const categories = skills.locator('.grid.md\\:grid-cols-2.lg\\:grid-cols-3 > div');
        const count = await categories.count();
        expect(count).toBeGreaterThan(0);
      });

      test('should display Projects section properly', async ({ page }) => {
        const projects = page.locator('#projects');
        await expect(projects).toBeVisible();
      });

      test('should display Contact section properly', async ({ page }) => {
        const contact = page.locator('#contact');
        await expect(contact).toBeVisible();
      });

      test('should have proper navigation alignment', async ({ page }) => {
        // Use role-based selector to target only the main navigation (avoids strict mode
        // violation from multiple nav elements in the DOM)
        const navbar = page.getByRole('navigation', { name: 'Main navigation' });
        await expect(navbar).toBeVisible();

        // Check logo is visible - logo renders as "REY." with accent dot
        const logo = navbar.locator('a[href="#hero"]').first();
        await expect(logo).toBeVisible();

        // Check nav links are visible
        const navAnchorLinks = navbar.locator('a[href^="#"]');
        const linkCount = await navAnchorLinks.count();
        expect(linkCount).toBeGreaterThan(0);
      });

      test('should have consistent section container alignment', async ({ page }) => {
        // All sections should have same left/right padding (section-container class)
        const containers = page.locator('.section-container');
        const count = await containers.count();

        for (let i = 0; i < count; i++) {
          const container = containers.nth(i);
          const box = await container.boundingBox();
          if (box) {
            // Left edge should be consistent (around 16-24px from viewport edge on mobile)
            expect(box.x).toBeGreaterThanOrEqual(0);
            // Right edge should not overflow
            expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 10);
          }
        }
      });

      test('should capture screenshot for visual regression', async ({ page }) => {
        await page.screenshot({
          path: `test-results/screenshots/${viewport.name}-fullpage.png`,
          fullPage: true
        });
      });
    });
  }
});

test.describe('Process Section Interactive Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('http://localhost:3003');
    await page.waitForLoadState('networkidle');
  });

  test('desktop: step cards should have hover animation', async ({ page }) => {
    const process = page.locator('#process');
    // Target the step card wrapper in desktop horizontal layout (w-1/5 class)
    const firstCard = process.locator('.w-1\\/5').first();

    // Get initial transform
    const initialTransform = await firstCard.evaluate(el =>
      window.getComputedStyle(el).transform
    );

    // Hover over the card
    await firstCard.hover();
    await page.waitForTimeout(300);

    // Check transform changed (scale)
    const hoverTransform = await firstCard.evaluate(el =>
      window.getComputedStyle(el).transform
    );

    // Should have scale transform
    expect(hoverTransform).not.toBe(initialTransform);
  });

  test('mobile: step numbers should be readable in vertical layout', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await page.waitForLoadState('networkidle');

    const process = page.locator('#process');
    // In mobile vertical layout, step numbers are inside the Card (no lg:hidden wrapper)
    const stepNumbers = process.locator('.font-heading.text-display-lg.font-bold.text-accent');
    const count = await stepNumbers.count();
    expect(count).toBe(5);

    // Verify color is accent (orange)
    for (let i = 0; i < count; i++) {
      const el = stepNumbers.nth(i);
      await expect(el).toBeVisible();
      const color = await el.evaluate(el => window.getComputedStyle(el).color);
      expect(color).toContain('245');
    }
  });
});