# Playwright E2E tests

[![E2E tests](https://github.com/Rodri1923/playwright-e2e-tests/actions/workflows/e2e.yml/badge.svg)](https://github.com/Rodri1923/playwright-e2e-tests/actions/workflows/e2e.yml)

End-to-end test suite with **Playwright + TypeScript** for two of my own web apps, using the **Page Object Model**. It runs in GitHub Actions on every push, on PRs and weekly, and publishes the HTML report as an artifact.

*Versión en español: [README.es.md](README.es.md)*

| App under test | What the tests cover |
|---|---|
| [**Presupuestador**](https://github.com/Rodri1923/presupuestador) · React + TS + Supabase ([live demo](https://rodri1923.github.io/presupuestador/?demo)) | Login screen, "try without account" demo mode, building a quote step by step, material search (accent/case-insensitive), quantity changes and totals incl. 22% VAT, saving, PDF and Word downloads |
| [**Galería de arte**](https://github.com/Rodri1923/galeria-de-arte) · React + Tailwind ([live](https://rodri1923.github.io/galeria-de-arte/)) | Page load without console errors, menu navigation, carousels by category, lightbox (open / Escape / close button), alt text on every artwork, no horizontal scroll, desktop **and** mobile (Pixel 7) |

<img src="docs/presupuestador.png" width="49%" alt="Presupuestador: quote being built"> <img src="docs/galeria.png" width="49%" alt="Galería de arte landing">

## Run it

```bash
npm ci
npx playwright install chromium
npm test                    # everything, against the public URLs
npm run test:presupuestador # just one app
npm run test:galeria
npm run report              # open the HTML report
```

Against a local copy of an app:

```bash
PRESUPUESTADOR_URL=http://localhost:4173/presupuestador/ GALERIA_URL=http://localhost:4174/ npm test
```

## Structure

```
pages/                 Page Objects: one class per screen (locators + actions)
  presupuestador/      LoginPage, InicioPage, ArmarPresupuestoPage
  galeria/             GaleriaPage
tests/                 Specs: only "what is checked", no selectors
  presupuestador/      smoke, build a quote, downloads (+ fixtures.ts)
  galeria/             smoke/navigation/lightbox, responsive
playwright.config.ts   3 projects: presupuestador, galeria (desktop), galeria-mobile
.github/workflows/     CI
```

## Design decisions

- **Page Objects + fixtures.** Specs read like the user flow (`armar.agregarMaterial('portland')`); if the UI changes, only the page object changes.
- **Accessible locators first** (`getByRole`, `getByLabel`), so tests also protect accessibility. CSS selectors only where there is no role.
- **No test data setup needed.** The Presupuestador demo mode keeps everything in the browser, so every test starts from a clean, identical state and is independent and parallel-safe.
- **Tags** `@smoke` / `@regression` in test titles (`npx playwright test --grep @smoke`).
- **Bug found while writing the tests:** in the gallery lightbox the close button sits 40px *above* the image, so with tall images on a desktop screen it falls outside the viewport. It is documented with `test.fail()`: the suite stays green while the bug exists and goes red the day it is fixed, reminding me to remove the annotation.
- Failures keep a screenshot and a trace (`trace: on-first-retry`) for debugging.
