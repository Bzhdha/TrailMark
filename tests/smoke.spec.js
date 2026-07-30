const { test, expect } = require('@playwright/test');
const path = require('path');
const url = require('url');

const indexUrl = url.pathToFileURL(path.join(__dirname, '..', 'index.html')).toString();

test('app loads without console errors and nav switches pages', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto(indexUrl);
  await expect(page).toHaveTitle('TrailMark');
  await expect(page.locator('#page-trails')).toHaveClass(/active/);

  await page.getByRole('button', { name: '+ Import' }).click();
  await expect(page.locator('#page-import')).toHaveClass(/active/);

  await page.getByRole('button', { name: '🗺️ Carte' }).click();
  await expect(page.locator('#page-map')).toHaveClass(/active/);

  expect(errors, `Console/page errors:\n${errors.join('\n')}`).toEqual([]);
});
