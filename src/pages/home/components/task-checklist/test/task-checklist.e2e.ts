import { expect, test } from '@playwright/test';

test('filter, toggle and empty state are visible behavior', async ({
  page,
}) => {
  await page.goto(process.env.PAGES_BASE || '/');
  await page.getByRole('link', { name: 'Try the live demo' }).click();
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

test('help popover, escape and reset work', async ({ page }) => {
  await page.goto(process.env.PAGES_BASE || '/');
  await page.getByRole('link', { name: 'Try the live demo' }).click();
  const help = page.getByRole('button', { name: 'How the demo works' });
  await help.click();
  await expect(
    page.getByRole('heading', { name: 'How the demo works' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('heading', { name: 'How the demo works' }),
  ).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Search tasks' }).fill('verify');
  await page
    .getByRole('button', { name: 'Complete Verify before declaring done' })
    .click();
  await page.getByRole('button', { name: 'Reset demo' }).click();
  await expect(page.getByRole('textbox', { name: 'Search tasks' })).toHaveValue(
    '',
  );
  await expect(page.getByRole('listitem')).toHaveCount(3);
  await expect(
    page.getByRole('button', { name: 'Complete Verify before declaring done' }),
  ).toBeVisible();
});
