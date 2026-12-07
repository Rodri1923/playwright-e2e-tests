import { test, expect } from './fixtures';

test.describe('Presupuestador: humo', { tag: '@smoke' }, () => {
  test('la pantalla de entrada carga con sus campos', async ({ login }) => {
    await login.abrir();
    await expect(login.mail).toBeVisible();
    await expect(login.clave).toBeVisible();
    await expect(login.entrar).toBeEnabled();
    await expect(login.probarSinCuenta).toBeVisible();
  });

  test('"Probar sin cuenta" entra a la sanitaria de ejemplo', async ({ login, inicio }) => {
    await login.abrir();
    await login.probarSinCuenta.click();
    await expect(inicio.titulo).toBeVisible();
    await expect(inicio.nuevoPresupuesto).toBeVisible();
    await expect(inicio.presupuestos).toHaveCount(3);
  });

  test('el link ?demo entra directo y muestra los presupuestos de ejemplo', async ({ inicio }) => {
    await inicio.abrirDemo();
    await expect(inicio.presupuestoDe('Colegio San José')).toBeVisible();
  });

  test('"Me olvidé la contraseña" cambia a la pantalla de recuperación y se puede volver', async ({ login, page }) => {
    await login.abrir();
    await login.olvideMiClave.click();
    await expect(page.getByRole('heading', { name: 'Recuperar contraseña' })).toBeVisible();
    await page.getByRole('button', { name: 'Volver a entrar' }).click();
    await expect(login.titulo).toBeVisible();
  });

  test('salir de la demo vuelve al login', async ({ inicio, login }) => {
    await inicio.abrirDemo();
    await inicio.salir.click();
    await expect(login.probarSinCuenta).toBeVisible();
  });
});
