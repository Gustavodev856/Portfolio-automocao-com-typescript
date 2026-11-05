import { test, expect, request } from "@playwright/test"

const APIUrl = 'https://api-qa-fap2026.onrender.com/api'
test.describe('test api lojaQA', ()=>{
    test("get catalogo lojaQa", async ({request}) => {
        const res = await request.get(`${APIUrl}/products`)

        //Validar status code 200
        expect(res.status()).toBe(200)
        //Valida se status entre 200 a 299(status de sucesso de api ok)
        expect(res.ok).toBeTruthy()

       const bodyResponse = await res.json()

        expect(bodyResponse).toHaveProperty("id", 1)
        expect(bodyResponse).toHaveProperty("name")
        expect(typeof bodyResponse.name).toBe("string")
    })   

    test ('post login lojaQA', async ({request}) => {
        const res = await request.post(`${APIUrl}/login`,
            {
                data:{
                    "email": "admin@system.com",
                    "password": "AdminPassword123"
                },
                headers:{
                    'Content-Type':'application/json'
                }
            }
        )
    })
})