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
  await expect(
    page.getByRole('link', { name: 'Try Astro demo' }),
  ).toHaveAttribute('href', 'https://kostia7alania.ru/astro-ai-first-starter/');
  for (const width of [320, 390, 768, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test('bundled assets stay local and build metadata is honest', async ({
  page,
  baseURL,
}) => {
  if (!baseURL) throw new Error('Missing base URL');
  const origin = new URL(baseURL).origin;
  const external: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (['http:', 'https:'].includes(url.protocol) && url.origin !== origin)
      external.push(url.href);
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(process.env.PAGES_BASE || '/');
  await expect(page.locator('footer .build-badge')).toHaveCount(1);
  if (process.env.VITE_BUILD_DATE) {
    await expect(page.locator('time')).toHaveAttribute(
      'datetime',
      process.env.VITE_BUILD_DATE,
    );
  } else {
    await expect(page.locator('.build-badge summary')).toContainText(
      'Local build',
    );
  }
  await page.getByRole('link', { name: 'Try the live demo' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
  await page.getByRole('button', { name: 'How the demo works' }).click();
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test('shared stack chooser updates its recommendation', async ({ page }) => {
  await page.goto(process.env.PAGES_BASE || '/');
  await expect(page.locator('#pick-result')).toHaveText('Astro');
  await page.getByRole('radio', { name: /App-first/ }).check();
  await expect(page.locator('#pick-result')).toHaveText('Vue + Vite');
  await page.getByRole('radio', { name: /Mixed/ }).check();
  await expect(page.locator('#pick-result')).toHaveText('Astro + Vue');
});
