import { expect, type Locator, type Page } from '@playwright/test';

/** Página única de la galería de arte: portada, carruseles por categoría, destacadas, artista y contacto. */
export class GaleriaPage {
  constructor(private readonly page: Page) {}

  get portada() {
    return this.page.locator('#hero-section');
  }
  get tituloPortada() {
    return this.portada.getByRole('heading', { level: 1 });
  }
  get botonMenu() {
    return this.page.getByRole('button', { name: 'Menu' });
  }
  get galeria() {
    return this.page.locator('#gallery-section');
  }
  get lightbox() {
    return this.page.getByRole('button', { name: 'Cerrar visor de imagen' });
  }
  get imagenAmpliada() {
    return this.lightbox.locator('xpath=ancestor::div[1]').locator('img');
  }

  async abrir() {
    await this.page.goto('./');
    await expect(this.tituloPortada).toBeVisible();
  }

  /** Abre el menú y elige una opción (Inicio, Galeria, Obras Destacadas, Sobre la Artista, Contacto). */
  async irA(opcion: string) {
    await this.botonMenu.click();
    await this.page.getByRole('navigation').getByRole('button', { name: opcion, exact: true }).click();
  }

  seccion(titulo: string): Locator {
    return this.galeria.locator('section').filter({ has: this.page.getByRole('heading', { name: titulo, exact: true }) });
  }

  obras(titulo: string): Locator {
    return this.seccion(titulo).locator('img');
  }

  async abrirObra(categoria: string, indice = 0) {
    // Se hace click en la tarjeta (no en la <img>): un degradé encima de la imagen intercepta el puntero.
    const tarjeta = this.obras(categoria).nth(indice).locator('xpath=ancestor::div[contains(@class,"cursor-pointer")]');
    await tarjeta.scrollIntoViewIfNeeded();
    await tarjeta.click();
    await expect(this.lightbox).toBeVisible();
  }
}
