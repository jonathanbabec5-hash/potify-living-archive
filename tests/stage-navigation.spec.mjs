import { test, expect } from '@playwright/test';

const titles = ['Seed', 'Roots', 'Soil', 'Canopy', 'Flip', 'Stretch', 'Density',
  'Quiet Room', 'Cut', 'Dry Room', 'Cure', 'New Cycle'];

test('the twelve stage illustrations load and the next tap returns to Seed', async ({ page }) => {
  await page.goto('/');
  const title = page.locator('#stage-title');
  const artwork = page.locator('#stage-image');
  const next = page.locator('#next-stage');
  const images = [];
  for (const expected of titles) {
    await expect(title).toHaveText(expected);
    const current = await artwork.evaluate(async image => {
      await image.decode();
      return { src: image.currentSrc, width: image.naturalWidth };
    });
    expect(current.width).toBeGreaterThan(0);
    images.push(current.src);
    await next.tap();
  }
  expect(new Set(images).size).toBe(titles.length);
  await expect(title).toHaveText('Seed');
  await expect(artwork).toHaveJSProperty('currentSrc', images[0]);
});
