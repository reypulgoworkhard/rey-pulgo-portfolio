import { test, expect } from '@playwright/test';

test.describe('AI Workflows Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3003');
    await page.waitForLoadState('networkidle');
  });

  test('should display AI Workflows section heading', async ({ page }) => {
    const heading = page.locator('#ai-heading');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('AI Platforms I Use to Accelerate Delivery');
  });

  test('should display GHL (GoHighLevel) platform card', async ({ page }) => {
    const ghlCard = page.locator('text=GHL (GoHighLevel)').first();
    await expect(ghlCard).toBeVisible();
  });

  test('should not display Make platform card', async ({ page }) => {
    const makeCard = page.locator('text=Make (Integromat)');
    await expect(makeCard).not.toBeVisible();
  });

  test('should load all platform logos', async ({ page }) => {
    // Check that all logo images are loaded
    const logos = [
      '/icons/ai/claude.webp',
      '/icons/ai/chatgpt.webp',
      '/icons/ai/gemini.webp',
      '/icons/ai/ghl.jpg',
      '/icons/ai/zapier.png',
      '/icons/ai/n8n.png',
    ];

    for (const logo of logos) {
      const img = page.locator(`img[src="${logo}"]`);
      await expect(img).toBeVisible();

      // Verify the image actually loaded (naturalWidth > 0)
      const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);
    }
  });

  test('should display all 6 platform cards', async ({ page }) => {
    const platformCards = page.locator('#ai .grid > div');
    await expect(platformCards).toHaveCount(6);
  });

  test('should have correct platform names', async ({ page }) => {
    const expectedPlatforms = [
      'Claude (Anthropic)',
      'ChatGPT (OpenAI)',
      'Google Gemini',
      'GHL (GoHighLevel)',
      'Zapier',
      'n8n',
    ];

    for (const platform of expectedPlatforms) {
      const card = page.locator(`text=${platform}`).first();
      await expect(card).toBeVisible();
    }
  });

  test('should have correct categories for each platform', async ({ page }) => {
    const categories = [
      'LLM - Reasoning & Analysis',
      'LLM - Creative & Iteration',
      'LLM - Multimodal & Research',
      'CRM & Marketing Automation',
      'Automation Platform',
    ];

    for (const category of categories) {
      const cat = page.locator(`text=${category}`).first();
      await expect(cat).toBeVisible();
    }
  });

  test('GHL card should have correct description when expanded', async ({ page }) => {
    // Find the card element that contains the GHL platform name (the Card with hover/group class)
    const ghlCard = page.locator('.group.cursor-pointer').filter({ hasText: 'GHL (GoHighLevel)' }).first();
    await ghlCard.click();
    await page.waitForTimeout(500);
    const description = ghlCard.locator('text=All-in-one sales and marketing platform');
    await expect(description).toBeVisible();
  });

  test('GHL card should have correct integrations when expanded', async ({ page }) => {
    const ghlCard = page.locator('.group.cursor-pointer').filter({ hasText: 'GHL (GoHighLevel)' }).first();
    await ghlCard.click();
    await page.waitForTimeout(500);

    const integrations = ['Zapier', 'n8n', 'Twilio', 'Stripe', 'Google/Meta Ads', 'WordPress', 'Mailgun'];

    for (const integration of integrations) {
      const int = ghlCard.locator(`text=${integration}`);
      await expect(int).toBeVisible();
    }
  });

  test('GHL card should have ROI metrics when expanded', async ({ page }) => {
    const ghlCard = page.locator('.group.cursor-pointer').filter({ hasText: 'GHL (GoHighLevel)' }).first();
    await ghlCard.click();
    await page.waitForTimeout(500);

    await expect(ghlCard.locator('text=Conversion Rate')).toBeVisible();
    await expect(ghlCard.locator('text=Response Time')).toBeVisible();
    await expect(ghlCard.locator('text=+35%')).toBeVisible();
    await expect(ghlCard.locator('text=< 2 min')).toBeVisible();
  });

  test('AI Philosophy section should be visible', async ({ page }) => {
    await expect(page.locator('text=My AI Philosophy')).toBeVisible();
  });
});