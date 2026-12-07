import { expect, type Page } from '@playwright/test';

/** Lista de presupuestos (pantalla de inicio una vez adentro). */
export class InicioPage {
  constructor(private readonly page: Page) {}

  get titulo() {
    return this.page.getByRole('heading', { name: 'Presupuestos', exact: true });
  }
  get nuevoPresupuesto() {
    return this.page.getByRole('button', { name: '+ Nuevo presupuesto' });
  }
  get configuracion() {
    return this.page.getByRole('button', { name: 'Configuración' });
  }
  get salir() {
    return this.page.getByRole('button', { name: 'Salir' });
  }
  get presupuestos() {
    return this.page.locator('ul.presupuestos li');
  }

  /** Entra a la sanitaria de ejemplo con el link ?demo (datos solo en el navegador). */
  async abrirDemo() {
    await this.page.goto('./?demo');
    await expect(this.titulo).toBeVisible();
  }

  presupuestoDe(cliente: string) {
    return this.presupuestos.filter({ hasText: cliente });
  }
}
