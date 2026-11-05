export interface CenarioLogin{
    perfil: string;
    email: string;
    senha: string;
    esperaSucesso: boolean;
    msgEsperada?: string;
    urlEsperada: RegExp
}

export const ctsLogin:CenarioLogin[] = [
    {
        perfil: 'Cliente',
        email: 'user@system.com',
        senha: 'UserPassword123',
        esperaSucesso: true,
        urlEsperada: /login\.html/
    }
]