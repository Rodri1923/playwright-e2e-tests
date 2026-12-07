import { defineConfig, devices } from '@playwright/test';

// Las apps se prueban por su URL pública. Para probar una copia local:
//   PRESUPUESTADOR_URL=http://localhost:4173/presupuestador/ GALERIA_URL=http://localhost:4174/ npx playwright test
const PRESUPUESTADOR_URL = process.env.PRESUPUESTADOR_URL ?? 'https://rodri1923.github.io/presupuestador/';
const GALERIA_URL = process.env.GALERIA_URL ?? 'https://rodri1923.github.io/galeria-de-arte/';

// En CI se usa el Chromium que instala Playwright. Localmente se puede usar Chrome instalado: PW_CHANNEL=chrome
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'presupuestador',
      testDir: './tests/presupuestador',
      use: { ...devices['Desktop Chrome'], channel, baseURL: PRESUPUESTADOR_URL },
    },
    {
      name: 'galeria',
      testDir: './tests/galeria',
      use: { ...devices['Desktop Chrome'], channel, baseURL: GALERIA_URL },
    },
    {
      name: 'galeria-mobile',
      testDir: './tests/galeria',
      use: { ...devices['Pixel 7'], channel, baseURL: GALERIA_URL },
    },
  ],
});
