import { test as base } from '@playwright/test';
import { LoginPage } from '../../pages/presupuestador/LoginPage';
import { InicioPage } from '../../pages/presupuestador/InicioPage';
import { ArmarPresupuestoPage } from '../../pages/presupuestador/ArmarPresupuestoPage';

type Pages = { login: LoginPage; inicio: InicioPage; armar: ArmarPresupuestoPage };

/** Cada test recibe sus page objects ya armados. Cada test arranca con un navegador limpio. */
export const test = base.extend<Pages>({
  login: async ({ page }, use) => use(new LoginPage(page)),
  inicio: async ({ page }, use) => use(new InicioPage(page)),
  armar: async ({ page }, use) => use(new ArmarPresupuestoPage(page)),
});

export { expect } from '@playwright/test';
