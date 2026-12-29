
import { test, expect } from '@playwright/test';

test('Primeiro teste - verificar página inicial do Playwright', async ({ page }) => {
  // Acessa o site oficial do Playwright
  await page.goto('https://playwright.dev/');

  // Localiza o botão Get started
  const botaoGetStarted = page.getByRole('link', {
    name: 'Get started',
  }).first();

  // Verifica se o elemento está visível
  await expect(botaoGetStarted).toBeVisible();
});
