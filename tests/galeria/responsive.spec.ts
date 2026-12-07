import { test, expect } from '@playwright/test';
import { GaleriaPage } from '../../pages/galeria/GaleriaPage';

// Corre en los dos proyectos (escritorio y Pixel 7): el mismo test valida ambos tamaños.
test.describe('Galería de arte: responsive', { tag: '@regression' }, () => {
  test('no hay scroll horizontal', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    const { scroll, ancho } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      ancho: document.documentElement.clientWidth,
    }));
    expect(scroll).toBeLessThanOrEqual(ancho);
  });

  test('el botón del menú es visible y se puede tocar', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await expect(galeria.botonMenu).toBeVisible();
    await galeria.botonMenu.click();
    await expect(page.getByRole('navigation')).toBeVisible();
  });

  test('captura de la portada', async ({ page }, testInfo) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await testInfo.attach(`portada-${testInfo.project.name}`, {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  });
});
