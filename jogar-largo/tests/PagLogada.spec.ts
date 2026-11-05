import {test, expect } from '../fixtures/auth.fixture'

test.describe('acesso area protegida - painel', ()=> {
    test('Deve acessar painel com usuario já logado', 
        async ({loggedPage}) => {

        await expect(loggedPage).toHaveURL(/painel\.html/)

        const h1Painel = loggedPage.locator('#panel!Title')
        await expect(h1Painel).toBeVisible

        const btSair = loggedPage.locator('#logoutButton')
        await expect(btSair).toBeVisible
        }
    )
})     