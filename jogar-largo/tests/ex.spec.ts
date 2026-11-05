import {test, expect} from "../../playwright-automation-suite/fixtures/auth.fixture";

test('usuario já logado', async ({loggedPage}) =>{
    await expect(loggedPage).toHaveURL(/painel\.html/)
})