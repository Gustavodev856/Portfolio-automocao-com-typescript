
# Meu Projeto Playwright

## Objetivo

Este projeto foi desenvolvido como atividade prática de introdução ao Playwright, utilizando TypeScript para configurar o ambiente e criar testes automatizados.

## Tecnologias utilizadas

- Node.js
- TypeScript
- Playwright
- Visual Studio Code

## Estrutura do projeto

- `tests/`: arquivos de testes automatizados.
- `pages/`: classes de páginas utilizando Page Object Model.
- `fixtures/`: configurações e recursos compartilhados entre testes.
- `playwright.config.ts`: configuração do Playwright.
- `tsconfig.json`: configuração do TypeScript.

## Primeiro teste

O arquivo `tests/primeiro-teste.spec.ts` realiza as seguintes ações:

1. Abre o navegador.
2. Acessa o site oficial do Playwright.
3. Localiza o link "Get started".
4. Verifica se o elemento está visível.

## Como executar

Instale as dependências:

```bash
npm install
```

Execute o primeiro teste:

```bash
npx playwright test tests/primeiro-teste.spec.ts
```

Verifique os tipos TypeScript:

```bash
npm run typecheck
```

## Resultado

O primeiro teste foi executado com sucesso, apresentando 1 teste aprovado.
