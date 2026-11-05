import { test, expect } from '@playwright/test';

test.describe('Desafio prático - Localizadores do painel', () => {

  // ===========================================================
  // BEFORE EACH - LOGIN COMO ADMINISTRADOR
  // ===========================================================

  test.beforeEach(async ({ page }) => {

    // 1. Acessar a página de login
    await page.goto(
      'https://alisonmelo.github.io/tioalison-pe-t4-fap26/projetos-base/01-sistema-login/login.html'
    );

    // 2. Localizar o campo de e-mail
    await page.locator('#email').fill('admin@system.com');

    // Localizar o campo de senha
    await page.locator('#password').fill('AdminPassword123');

    // Verificar se o botão Entrar está habilitado
    await expect(page.locator('#loginBtn')).toBeEnabled();

    // 3. Clicar no botão Entrar
    await page.locator('#loginBtn').click();

    // Aguardar o redirecionamento para o painel
    await page.waitForURL(/painel\.html/);

    // Confirmar que a seção administrativa foi carregada
    await expect(page.locator('#adminSection')).toBeVisible();
  });


  // ===========================================================
  // CT1 - USUÁRIOS
  // ===========================================================

  test('CT1 - Localizar filtro de usuário e identificar usuário na lista', async ({ page }) => {

    // Localizar e clicar na aba Usuários
    await page.locator('[data-tab="users"]').click();

    // Verificar se a aba de usuários está visível
    await expect(page.locator('#adminTabUsers')).toBeVisible();

    // Localizar a lista de usuários
    const listaUsuarios = page.locator('#adminUsersList');

    // Verificar se a lista está visível
    await expect(listaUsuarios).toBeVisible();

    // Identificar algum usuário na lista
    const primeiroUsuario = listaUsuarios.locator(':scope > *').first();

    await expect(primeiroUsuario).toBeVisible();
  });


  // ===========================================================
  // CT2 - PRODUTOS
  // ===========================================================

  test('CT2 - Localizar filtro de produtos e identificar produto', async ({ page }) => {

    // Localizar e clicar na aba Produtos
    await page.locator('[data-tab="products"]').click();

    // Verificar se a aba de produtos está visível
    await expect(page.locator('#adminTabProducts')).toBeVisible();

    // Localizar o campo de pesquisa de produtos
    const pesquisaProduto = page.locator('#productSearch');

    await expect(pesquisaProduto).toBeVisible();

    // Localizar o seletor de categorias
    const seletorCategorias = page.locator('#productCategoryFilter');

    await expect(seletorCategorias).toBeVisible();

    // Localizar a lista de produtos
    const listaProdutos = page.locator('#adminProductsList');

    await expect(listaProdutos).toBeVisible();

    // Identificar algum produto na lista
    const primeiroProduto = listaProdutos.locator(':scope > *').first();

    await expect(primeiroProduto).toBeVisible();
  });


  // ===========================================================
  // CT3 - LOJAS
  // ===========================================================

  test('CT3 - Localizar filtro de lojas e identificar informações da loja', async ({ page }) => {

    // Localizar e clicar na aba Lojas
    await page.locator('[data-tab="stores"]').click();

    // Verificar se a aba de lojas está visível
    await expect(page.locator('#adminTabStores')).toBeVisible();

    // Localizar a lista de lojas
    const listaLojas = page.locator('#adminStoresList');

    // Verificar se a lista está visível
    await expect(listaLojas).toBeVisible();

    // Identificar alguma loja na lista
    const primeiraLoja = listaLojas.locator(':scope > *').first();

    await expect(primeiraLoja).toBeVisible();
  });

});