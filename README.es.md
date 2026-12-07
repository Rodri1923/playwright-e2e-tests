# Tests E2E con Playwright

Suite de tests end-to-end con **Playwright + TypeScript** para dos apps mías, con el patrón **Page Object Model**. Corre en GitHub Actions en cada push, en PRs y una vez por semana, y deja el reporte HTML como artefacto.

- **Presupuestador:** pantalla de entrada, modo demo, armado de un presupuesto paso a paso, buscador de materiales (sin tildes), cambios de cantidad y totales con IVA, guardado y descargas de PDF y Word.
- **Galería de arte:** carga sin errores de consola, navegación del menú, carruseles por categoría, visor de imágenes (abrir / Escape / cerrar), texto alternativo, sin scroll horizontal, en escritorio y celular.

## Cómo correrlo

```bash
npm ci
npx playwright install chromium
npm test
npm run report   # abre el reporte HTML
```

## Estructura

- `pages/`: un *page object* por pantalla (selectores + acciones).
- `tests/`: los tests, que solo dicen **qué** se verifica.
- `playwright.config.ts`: tres proyectos (presupuestador, galería escritorio, galería celular).
- `.github/workflows/e2e.yml`: integración continua.

Más detalle en el [README en inglés](README.md).
