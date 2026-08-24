import { expect, test } from '@playwright/test';

test.describe('Construcciones Pugliese production smoke', () => {
  test.beforeEach(async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Dirección de obra');
    await expect(page.locator('#root')).not.toBeEmpty();
    expect(consoleErrors).toEqual([]);
  });

  test('renders the home page and navigates to portfolio detail', async ({ page }) => {
    await page.getByRole('link', { name: 'Portafolio' }).first().click();
    await expect(page).toHaveURL(/\/portafolio$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Casos de estudio');

    await page.getByRole('link', { name: /Residencial Altavista/i }).first().click();
    await expect(page).toHaveURL(/\/portafolio\/residencial-altavista$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Residencial Altavista');
  });

  test('mobile menu opens and closes through a navigation action', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile navigation is covered only in the mobile project.');

    await page.getByRole('button', { name: /abrir menú/i }).click();
    const mobileNavigation = page.getByRole('navigation', { name: /menú móvil/i });
    await expect(mobileNavigation).toBeVisible();

    await mobileNavigation.getByRole('link', { name: 'Contacto' }).click();
    await expect(page).toHaveURL(/\/contacto$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('conversación bien enfocada');
  });

  test('all public routes fit mobile, tablet and desktop screens', async ({ page }) => {
    const routes = [
      '/',
      '/servicios',
      '/portafolio',
      '/portafolio/residencial-altavista',
      '/proceso',
      '/testimonios',
      '/nosotros',
      '/faq',
      '/contacto',
    ];
    const viewports = [
      { width: 320, height: 700 },
      { width: 393, height: 852 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ];

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);

      for (const route of routes) {
        await page.goto(route);
        await expect(page.locator('#root')).not.toBeEmpty();
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        const hasHorizontalOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(
          hasHorizontalOverflow,
          `${route} overflows horizontally at ${viewport.width}px`,
        ).toBe(false);
      }
    }
  });
});
