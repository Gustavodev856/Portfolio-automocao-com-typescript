import { test, expect } from '@playwright/test'

const BASE_URL = 'https://alisonmelo.github.io/tioalison-pe-t4-fap26/projetos-base/01-sistema-login'

test.describe('ato 1 - valida carregamento e visibilidade de elementos', async () => {
    test('Validar titulo e carregamento da pagina', async ({ page }) => {
        //Navega até pagina de login
        await page.goto(`${BASE_URL}/login.html`)

        //Validar titulo
        await expect(page).toHaveTitle(/LojaQA | Entrar/i)
    })
    test('Verificar exibicao do campo dos form de login', async ({ page }) => {
        //Navega até pagina de login
        await page.goto(`${BASE_URL}/login.html`)

        //validar campos

        await expect(page.locator('#email')).toBeVisible()
        await expect(page.locator('#password')).toBeVisible()
        await expect(page.locator('#loginBtn')).toBeVisible()

        //Verificar se btn esta desativado
        await expect(page.locator(`#loginBtn`)).toBeDisabled()
    })
})

test.describe('ato 2 - Caminho Feliz', () => {
    test('Valida acesso e redirecional ao painel', async({page}) => {
        
        //Navega até pagina de login
        await page.goto(`${BASE_URL}/login.html`)
        
        //preencher campos utilizando o fill()
        await page.fill('#email', 'dondoca1234@gmail.com')
        await page.fill('#password', '1234567890')

        //Validar botao ativo
        await expect(page.locator('#loginBtn')).toBeEnabled

        //acao de clique no Btn
        await page.click('#loginBtn')

        //validar o redirecionamento para a pagina /painel
        await expect(page).toHaveURL(/painel\.html/)
        
    
    })

    test('Verificar botão login desativado quando email incorreto', async ({page}) => {
        //Navega até pagina de login
        await page.goto(`${BASE_URL}/login.html`)

        //preencher campos utilizando o fill()
        await page.fill('#email', 'email_sem_formato')
        await page.fill('#password', '123456789')

        //Validar botao ativo
        await expect(page.locator('#loginBtn')).toBeDisabled
    })

})

// cria bloco de teste ato 3 para cria usuarios de clientes e lojista e validar o formulario de cadastro e o login deles

// ATO 3 - Cadastro e login de usuários


// ============================================================
// ATO 3 - Cadastro e login de usuários
// ============================================================

test.describe('ato 3 - Cadastro de usuarios', () => {

    // ============================================================
    // MASSA DE TESTE PARA CADASTRO
    // ============================================================

    const cliente = {
        nome: 'Cliente Teste',
        email: 'cliente_teste123@gmail.com',
        senha: '1234567890',
        role: 'user',
    }

    const lojista = {
        nome: 'Lojista Teste',
        email: 'lojista_teste123@gmail.com',
        senha: '1234567890',
        role: 'seller',
        loja: 'Loja Teste',
    }


    // ============================================================
    // USUÁRIOS DISPONIBILIZADOS PELA APLICAÇÃO
    //
    // Esses usuários são utilizados nos testes de LOGIN.
    // Assim o teste de login não depende do teste de cadastro.
    // ============================================================

    const usuarioClienteQA = {
        email: 'user@system.com',
        senha: 'UserPassword123',
    }

    const usuarioLojistaQA = {
        email: 'lojista@system.com',
        senha: 'SellerPass123',
    }


    // ============================================================
    // VALIDAR FORMULÁRIO DE CADASTRO
    // ============================================================

    test('Validar formulario de cadastro', async ({ page }) => {

        await page.goto(`${BASE_URL}/login.html`)

        // Abrir cadastro
        await page
            .getByRole('link', { name: 'Criar conta' })
            .click()

        // Validar seção
        await expect(
            page.locator('#section-register')
        ).toBeVisible()

        // Validar campos
        await expect(
            page.locator('#reg-name')
        ).toBeVisible()

        await expect(
            page.locator('#reg-email')
        ).toBeVisible()

        await expect(
            page.locator('#reg-password')
        ).toBeVisible()

        await expect(
            page.locator('#reg-role')
        ).toBeVisible()

        // Validar botão
        await expect(
            page.locator('#registerBtn')
        ).toBeVisible()
    })


    // ============================================================
    // CADASTRAR CLIENTE
    // ============================================================

    test('Cadastrar usuario normal - cliente', async ({ page }) => {

        await page.goto(`${BASE_URL}/login.html`)

        // Abrir cadastro
        await page
            .getByRole('link', { name: 'Criar conta' })
            .click()

        await expect(
            page.locator('#section-register')
        ).toBeVisible()

        // Preencher dados
        await page.fill(
            '#reg-name',
            cliente.nome
        )

        await page.fill(
            '#reg-email',
            cliente.email
        )

        await page.fill(
            '#reg-password',
            cliente.senha
        )

        // Selecionar cliente
        await page.selectOption(
            '#reg-role',
            cliente.role
        )

        // Validar dados
        await expect(
            page.locator('#reg-name')
        ).toHaveValue(cliente.nome)

        await expect(
            page.locator('#reg-email')
        ).toHaveValue(cliente.email)

        await expect(
            page.locator('#reg-password')
        ).toHaveValue(cliente.senha)

        await expect(
            page.locator('#reg-role')
        ).toHaveValue(cliente.role)

        // Botão deve estar habilitado
        await expect(
            page.locator('#registerBtn')
        ).toBeEnabled()

        // Cadastrar
        await page.click('#registerBtn')

        /*
         * O script.js retorna para section-login depois
         * que a API confirma o cadastro.
         *
         * O timeout maior é para dar tempo à API Render
         * responder, caso ela esteja "acordando".
         */
        await expect(
            page.locator('#section-login')
        ).toBeVisible({
            timeout: 15000
        })

        // Confirmar que realmente estamos na tela de login
        await expect(
            page.locator('#email')
        ).toBeVisible()

        await expect(
            page.locator('#password')
        ).toBeVisible()
    })


    // ============================================================
    // CADASTRAR LOJISTA
    // ============================================================

    test('Cadastrar usuario lojista', async ({ page }) => {

        await page.goto(`${BASE_URL}/login.html`)

        // Abrir cadastro
        await page
            .getByRole('link', { name: 'Criar conta' })
            .click()

        await expect(
            page.locator('#section-register')
        ).toBeVisible()

        // Preencher dados
        await page.fill(
            '#reg-name',
            lojista.nome
        )

        await page.fill(
            '#reg-email',
            lojista.email
        )

        await page.fill(
            '#reg-password',
            lojista.senha
        )

        // Selecionar lojista
        await page.selectOption(
            '#reg-role',
            lojista.role
        )

        // O campo de loja deve aparecer
        await expect(
            page.locator('#store-name-group')
        ).toBeVisible()

        await expect(
            page.locator('#reg-store-name')
        ).toBeVisible()

        // Preencher loja
        await page.fill(
            '#reg-store-name',
            lojista.loja
        )

        // Validar dados
        await expect(
            page.locator('#reg-name')
        ).toHaveValue(lojista.nome)

        await expect(
            page.locator('#reg-email')
        ).toHaveValue(lojista.email)

        await expect(
            page.locator('#reg-password')
        ).toHaveValue(lojista.senha)

        await expect(
            page.locator('#reg-role')
        ).toHaveValue(lojista.role)

        await expect(
            page.locator('#reg-store-name')
        ).toHaveValue(lojista.loja)

        // Botão habilitado
        await expect(
            page.locator('#registerBtn')
        ).toBeEnabled()

        // Cadastrar
        await page.click('#registerBtn')

        // Aguardar retorno ao login
        await expect(
            page.locator('#section-login')
        ).toBeVisible({
            timeout: 15000
        })

        await expect(
            page.locator('#email')
        ).toBeVisible()
    })


    // ============================================================
    // LOGIN DO CLIENTE
    //
    // NÃO depende do teste "Cadastrar cliente".
    //
    // Usa o usuário de QA fornecido pela aplicação:
    // user@system.com / UserPassword123
    // ============================================================

    test('Realizar login com usuario cliente cadastrado', async ({ page }) => {

        await page.goto(`${BASE_URL}/login.html`)

        // Preencher e-mail
        await page.fill(
            '#email',
            usuarioClienteQA.email
        )

        // Preencher senha
        await page.fill(
            '#password',
            usuarioClienteQA.senha
        )

        // Validar valores
        await expect(
            page.locator('#email')
        ).toHaveValue(
            usuarioClienteQA.email
        )

        await expect(
            page.locator('#password')
        ).toHaveValue(
            usuarioClienteQA.senha
        )

        // O botão deve estar habilitado
        await expect(
            page.locator('#loginBtn')
        ).toBeEnabled()

        // Realizar login
        await page.click('#loginBtn')

        /*
         * O script.js executa:
         *
         * window.location.href = 'painel.html'
         *
         * Depois do login bem-sucedido.
         */
        await expect(page).toHaveURL(
            /painel\.html/,
            {
                timeout: 20000
            }
        )

        // Validar que o painel carregou
        await expect(
            page.locator('#panelTitle')
        ).toBeVisible({
            timeout: 10000
        })
    })


    // ============================================================
    // LOGIN DO LOJISTA
    //
    // Também é independente do teste de cadastro.
    // ============================================================

    test('Realizar login com usuario lojista cadastrado', async ({ page }) => {

        await page.goto(`${BASE_URL}/login.html`)

        // Preencher e-mail
        await page.fill(
            '#email',
            usuarioLojistaQA.email
        )

        // Preencher senha
        await page.fill(
            '#password',
            usuarioLojistaQA.senha
        )

        // Validar valores
        await expect(
            page.locator('#email')
        ).toHaveValue(
            usuarioLojistaQA.email
        )

        await expect(
            page.locator('#password')
        ).toHaveValue(
            usuarioLojistaQA.senha
        )

        // Botão habilitado
        await expect(
            page.locator('#loginBtn')
        ).toBeEnabled()

        // Realizar login
        await page.click('#loginBtn')

        // Validar redirecionamento
        await expect(page).toHaveURL(
            /painel\.html/,
            {
                timeout: 20000
            }
        )

        // Validar painel
        await expect(
            page.locator('#panelTitle')
        ).toBeVisible({
            timeout: 10000
        })
    })

})