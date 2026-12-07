import { expect, type Locator, type Page } from '@playwright/test';

/** Asistente de 5 pasos para armar un presupuesto, con la hoja a la derecha. */
export class ArmarPresupuestoPage {
  constructor(private readonly page: Page) {}

  get titulo() {
    return this.page.getByRole('heading', { level: 1 });
  }
  get estadoGuardado() {
    return this.page.getByRole('status').filter({ hasText: /Guardad|Guardando|Sin guardar/ });
  }
  get pregunta() {
    return this.page.locator('h2.pregunta');
  }
  get siguiente() {
    return this.page.locator('.armar-izquierda').getByRole('button', { name: /Siguiente|Seguir|Continuar/ });
  }
  get atras() {
    return this.page.getByRole('button', { name: '← Atrás' });
  }
  get volverAInicio() {
    return this.page.getByRole('button', { name: 'Volver a Presupuestos' });
  }
  get hoja() {
    return this.page.locator('.armar-derecha');
  }
  get botonPdf() {
    return this.page.getByRole('button', { name: 'Descargar PDF' }).first();
  }
  get botonWord() {
    return this.page.getByRole('button', { name: 'Descargar Word' }).first();
  }

  // Paso 1: cliente
  get cliente() {
    return this.page.getByLabel('Nombre del cliente');
  }
  get trabajo() {
    return this.page.getByLabel(/Trabajo a realizar/);
  }

  // Paso 2: materiales
  get buscarMaterial() {
    return this.page.getByRole('combobox', { name: 'Agregar material' });
  }
  get sugerencias() {
    return this.page.getByRole('listbox').getByRole('option');
  }
  get totalMateriales() {
    return this.page.locator('.subtotal-paso', { hasText: 'Total materiales' });
  }
  get totalDelPresupuesto() {
    return this.page.locator('.gran-total');
  }

  paso(n: number): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^Paso ${n}:`) });
  }

  async irAlPaso(n: number) {
    await this.paso(n).click();
  }

  async completarCliente(nombre: string, trabajo?: string) {
    await this.cliente.fill(nombre);
    if (trabajo) await this.trabajo.fill(trabajo);
  }

  /** Busca por texto y elige la primera sugerencia que contenga `nombre`. */
  async agregarMaterial(buscar: string, sugerencia: string | RegExp = buscar) {
    await this.buscarMaterial.fill(buscar);
    await this.sugerencias.filter({ hasText: sugerencia }).first().click();
  }

  renglon(material: string): Locator {
    return this.page.locator('li.renglon').filter({ hasText: material });
  }

  cantidad(material: string): Locator {
    return this.page.getByRole('textbox', { name: `Cantidad de ${material}` });
  }

  async masUno(material: string) {
    await this.page.getByRole('button', { name: `Cantidad de ${material}: uno más` }).click();
  }

  async quitar(material: string) {
    await this.page.getByRole('button', { name: `Quitar ${material}` }).click();
  }

  async esperarGuardado() {
    await expect(this.page.getByRole('status').filter({ hasText: 'Guardado' })).toBeVisible();
  }
}
