
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type CenarioLogin = {
  nome: string;
  email: string;
  senha: string;
  sucesso: boolean;
};

const cenarios: CenarioLogin[] = [
  {
    nome: 'Cliente válido',
    email: 'user@system.com',
    senha: 'UserPassword123',
    sucesso: true,
  },
  {
    nome: 'Administrador válido',
    email: 'admin@system.com',
    senha: 'AdminPassword123',
    sucesso: true,
  },
  {
    nome: 'Senha incorreta',
    email: 'user@system.com',
    senha: 'SenhaErrada123!',
    sucesso: false,
  },
];

for (const cenario of cenarios) {
  test(`Data-driven: ${cenario.nome}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(cenario.email, cenario.senha);

    if (cenario.sucesso) {
      await expect(page).toHaveURL(/painel\.html$/);
    } else {
      await expect(loginPage.error).toBeVisible();
    }
  });
}
