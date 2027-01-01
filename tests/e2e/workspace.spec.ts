import { expect, test } from '@playwright/test';

test('filter, toggle and empty state are visible behavior', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Start small. Ship with proof.' }),
  ).toBeVisible();
  await page.getByRole('textbox', { name: 'Search tasks' }).fill('verify');
  await expect(page.getByRole('listitem')).toHaveCount(1);
  await page
    .getByRole('button', { name: 'Complete Verify before declaring done' })
    .click();
  await expect(
    page.getByRole('button', { name: 'Reopen Verify before declaring done' }),
  ).toBeVisible();
  await page.getByRole('checkbox', { name: 'Open only' }).check();
  await expect(page.getByRole('status')).toHaveText(
    'No tasks match these filters.',
  );
});

test('navigation and narrow layout do not overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'About this starter' }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'About this starter' }),
  ).toBeVisible();
});
