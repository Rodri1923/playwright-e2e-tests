import { test, expect } from './fixtures';

test.describe('Presupuestador: armar un presupuesto', { tag: '@regression' }, () => {
  test.beforeEach(async ({ inicio }) => {
    await inicio.abrirDemo();
    await inicio.nuevoPresupuesto.click();
  });

  test('arranca en el paso 1 pidiendo el cliente', async ({ armar }) => {
    await expect(armar.titulo).toHaveText('Presupuesto nuevo');
    await expect(armar.pregunta).toHaveText('¿Para quién es el presupuesto?');
  });

  test('el nombre del cliente aparece en la hoja y se guarda solo', async ({ armar }) => {
    await armar.completarCliente('Laura Fernández', 'Reforma de baño');
    await expect(armar.hoja).toContainText('Laura Fernández');
    await armar.esperarGuardado();
  });

  test('buscar materiales ignora tildes y mayúsculas', async ({ armar }) => {
    await armar.irAlPaso(2);
    await armar.buscarMaterial.fill('CANO pvc');
    await expect(armar.sugerencias.filter({ hasText: 'Caño PVC 110' })).toBeVisible();
    await expect(armar.sugerencias.filter({ hasText: 'Caño PVC 50' })).toBeVisible();
  });

  test('si el material no existe se ofrece agregarlo como nuevo', async ({ armar }) => {
    await armar.irAlPaso(2);
    await armar.buscarMaterial.fill('Sifón especial');
    await expect(armar.sugerencias).toHaveCount(1);
    await expect(armar.sugerencias.first()).toContainText('Agregar «Sifón especial» como material nuevo');
  });

  test('agregar materiales y cambiar la cantidad recalcula el total', async ({ armar }) => {
    await armar.irAlPaso(2);
    await armar.agregarMaterial('llave de paso', 'Llave de paso 3/4'); // $ 690 c/u
    await armar.agregarMaterial('pegamento', 'Pegamento para PVC'); // $ 320 c/u
    await expect(armar.totalMateriales).toContainText('1.010,00');

    await armar.masUno('Llave de paso 3/4'); // 2 llaves
    await expect(armar.totalMateriales).toContainText('1.700,00');
    await expect(armar.hoja).toContainText('Llave de paso 3/4');
  });

  test('quitar un material lo saca de la lista y del total', async ({ armar }) => {
    await armar.irAlPaso(2);
    await armar.agregarMaterial('portland');
    await expect(armar.totalMateriales).toContainText('450,00');
    await armar.quitar('Portland');
    await expect(armar.renglon('Portland')).toHaveCount(0);
    await expect(armar.totalMateriales).toContainText('0,00');
  });

  test('el presupuesto armado aparece en la lista de inicio', async ({ armar, inicio }) => {
    await armar.completarCliente('Cliente de prueba QA', 'Cambio de llave');
    await armar.irAlPaso(2);
    await armar.agregarMaterial('llave de paso', 'Llave de paso 3/4');
    await armar.esperarGuardado();
    await armar.volverAInicio.click();
    await expect(inicio.presupuestos).toHaveCount(4);
    await expect(inicio.presupuestoDe('Cliente de prueba QA')).toContainText('841,80'); // 690 + 22% de IVA
  });

  test('con presupuesto vacío no se puede descargar', async ({ armar }) => {
    await expect(armar.botonPdf).toBeDisabled();
    await expect(armar.botonWord).toBeDisabled();
  });
});
