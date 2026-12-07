import { test, expect } from '@playwright/test';
import { GaleriaPage } from '../../pages/galeria/GaleriaPage';

test.describe('Galería de arte: humo', { tag: '@smoke' }, () => {
  test('la portada carga con el nombre de la artista', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await expect(galeria.tituloPortada).toContainText('María Elida');
    await expect(page).toHaveTitle(/.+/);
  });

  test('carga sin errores de JavaScript en consola', async ({ page }) => {
    const errores: string[] = [];
    page.on('pageerror', (e) => errores.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !m.text().includes('Failed to load resource') && errores.push(m.text()));
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await galeria.galeria.scrollIntoViewIfNeeded();
    expect(errores).toEqual([]);
  });

  test('muestra los cuatro carruseles por categoría', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    for (const categoria of ['Todas las Obras', 'Marinas', 'Taperas', 'Bodegones']) {
      await expect(galeria.seccion(categoria)).toHaveCount(1);
    }
  });
});

test.describe('Galería de arte: navegación', { tag: '@regression' }, () => {
  test('el menú abre y cierra', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await galeria.botonMenu.click();
    const menu = page.getByRole('navigation');
    await expect(menu).toBeVisible();
    for (const opcion of ['Inicio', 'Galeria', 'Obras Destacadas', 'Sobre la Artista', 'Contacto']) {
      await expect(menu.getByRole('button', { name: opcion, exact: true })).toBeVisible();
    }
    await page.mouse.click(5, 300); // click afuera del panel
    await expect(menu).toBeHidden();
  });

  for (const [opcion, id] of [
    ['Galeria', 'gallery-section'],
    ['Obras Destacadas', 'featured-section'],
    ['Sobre la Artista', 'about-section'],
    ['Contacto', 'contact-section'],
  ]) {
    test(`"${opcion}" lleva a su sección`, async ({ page }) => {
      const galeria = new GaleriaPage(page);
      await galeria.abrir();
      await galeria.irA(opcion);
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1 });
    });
  }
});

test.describe('Galería de arte: obras y visor', { tag: '@regression' }, () => {
  test('click en una obra abre el visor con esa imagen', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    const primera = galeria.obras('Marinas').first();
    await primera.scrollIntoViewIfNeeded();
    const alt = await primera.getAttribute('alt');
    await galeria.abrirObra('Marinas');
    await expect(galeria.imagenAmpliada).toBeVisible();
    await expect(galeria.imagenAmpliada).toHaveAttribute('alt', alt!);
  });

  test('el visor se cierra con la X', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await galeria.abrirObra('Todas las Obras');
    await galeria.lightbox.click();
    await expect(galeria.lightbox).toBeHidden();
  });

  // Regresión de un bug que encontré con estos tests: la X estaba a -40px de la imagen y,
  // con imágenes altas en escritorio, quedaba fuera de la ventana y no se podía tocar.
  test('la X del visor queda siempre dentro de la pantalla', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await galeria.abrirObra('Todas las Obras');
    await expect(galeria.lightbox).toBeInViewport({ ratio: 1 });
  });

  test('el visor se cierra al hacer click fuera de la imagen', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await galeria.abrirObra('Todas las Obras');
    await page.mouse.click(3, 400);
    await expect(galeria.lightbox).toBeHidden();
  });

  test('el visor se cierra con la tecla Escape', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    await galeria.abrirObra('Taperas');
    await page.keyboard.press('Escape');
    await expect(galeria.lightbox).toBeHidden();
  });

  test('cada obra de "Todas las Obras" tiene texto alternativo', async ({ page }) => {
    const galeria = new GaleriaPage(page);
    await galeria.abrir();
    const imagenes = galeria.obras('Todas las Obras');
    expect(await imagenes.count()).toBeGreaterThan(0);
    for (const img of await imagenes.all()) {
      await expect(img).toHaveAttribute('alt', /.+/);
    }
  });
});
