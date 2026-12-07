import { test, expect } from './fixtures';

test.describe('Presupuestador: descargas', { tag: '@regression' }, () => {
  test.beforeEach(async ({ inicio, armar }) => {
    await inicio.abrirDemo();
    await inicio.nuevoPresupuesto.click();
    await armar.completarCliente('Cliente Descarga');
    await armar.irAlPaso(2);
    await armar.agregarMaterial('portland');
  });

  test('se descarga el PDF con nombre y contenido válidos', async ({ armar, page }) => {
    const descarga = page.waitForEvent('download');
    await armar.botonPdf.click();
    const archivo = await descarga;
    expect(archivo.suggestedFilename()).toMatch(/\.pdf$/);

    const ruta = await archivo.path();
    const { readFileSync } = await import('node:fs');
    expect(readFileSync(ruta).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('se descarga el Word', async ({ armar, page }) => {
    const descarga = page.waitForEvent('download');
    await armar.botonWord.click();
    const archivo = await descarga;
    expect(archivo.suggestedFilename()).toMatch(/\.docx$/);
  });
});
