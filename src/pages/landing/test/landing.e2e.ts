import { expect, test } from '@playwright/test';

test('landing explains the starter and links directly to the template', async ({
  page,
}) => {
  await page.goto(process.env.PAGES_BASE || '/');
  await expect(
    page.getByRole('heading', { name: 'From a prompt to production.' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Use this template' }),
  ).toHaveAttribute(
    'href',
    'https://github.com/kostia7alania/vue-ai-first-starter/generate',
  );
  for (const width of [390, 768, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});
