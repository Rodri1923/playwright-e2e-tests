import { expect, type Page } from '@playwright/test';

/** Pantalla de entrada del Presupuestador (login + botón "Probar sin cuenta"). */
export class LoginPage {
  constructor(private readonly page: Page) {}

  get titulo() {
    return this.page.getByRole('heading', { name: 'Presupuestador' });
  }
  get mail() {
    return this.page.getByLabel('Mail');
  }
  get clave() {
    return this.page.getByLabel('Contraseña');
  }
  get entrar() {
    return this.page.getByRole('button', { name: 'Entrar', exact: true });
  }
  get probarSinCuenta() {
    return this.page.getByRole('button', { name: 'Probar sin cuenta' });
  }
  get olvideMiClave() {
    return this.page.getByRole('button', { name: 'Me olvidé la contraseña' });
  }

  async abrir() {
    await this.page.goto('./');
    await expect(this.titulo).toBeVisible();
  }
}
