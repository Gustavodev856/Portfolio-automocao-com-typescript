
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('LojaQA - Login com Page Object Model', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Cenário 1: login com cliente válido', async ({ page }) => {
    await loginPage.login(
      'user@system.com',
      'UserPassword123'
    );

    await expect(page).not.toHaveURL(/login\.html/);
  });

  test('Cenário 2: login com senha incorreta', async () => {
    await loginPage.login(
      'user@system.com',
      'SenhaIncorreta123!'
    );

    await expect(loginPage.error).toBeVisible();
  });

  test('Cenário 3: botão inicia desabilitado', async () => {
    await expect(loginPage.loginBtn).toBeDisabled();
  });
});
