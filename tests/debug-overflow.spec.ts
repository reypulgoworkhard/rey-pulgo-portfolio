import { test, expect } from '@playwright/test';

test('debug overflow elements', async ({ page }) => {
  // Test tablet-landscape viewport
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('http://localhost:3003');
  await page.waitForLoadState('networkidle');

  // Get body scroll width
  const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  console.log('Body scrollWidth:', bodyWidth);
  console.log('Viewport width:', 1024);

  // Find all elements that exceed viewport width
  const overflowElements = await page.evaluate(() => {
    const viewportWidth = window.innerWidth;
    const results = [];
    const allElements = document.querySelectorAll('*');

    for (const el of allElements) {
      const rect = el.getBoundingClientRect();
      if (rect.width > viewportWidth + 5) {
        results.push({
          tag: el.tagName,
          class: el.className,
          id: el.id,
          width: rect.width,
          left: rect.left,
          right: rect.right,
          outerHTML: el.outerHTML.substring(0, 200)
        });
      }
    }
    return results;
  });

  console.log('Overflow elements:', JSON.stringify(overflowElements, null, 2));

  // Also check the section containers
  const containers = await page.locator('.section-container').all();
  for (const container of containers) {
    const box = await container.boundingBox();
    console.log('Container:', box);
  }

  // Check Process section specifically
  const process = page.locator('#process');
  const processBox = await process.boundingBox();
  console.log('Process section:', processBox);

  // Check the flex container inside process
  const processFlex = page.locator('#process .flex');
  const flexCount = await processFlex.count();
  console.log('Flex containers in process:', flexCount);
  for (let i = 0; i < flexCount; i++) {
    const box = await processFlex.nth(i).boundingBox();
    console.log(`Flex ${i}:`, box);
  }

  // Check Hero section
  const hero = page.locator('#hero');
  const heroBox = await hero.boundingBox();
  console.log('Hero section:', heroBox);

  // Check About section
  const about = page.locator('#about');
  const aboutBox = await about.boundingBox();
  console.log('About section:', aboutBox);

  // Check Services section
  const services = page.locator('#services');
  const servicesBox = await services.boundingBox();
  console.log('Services section:', servicesBox);
});