# Guia para agentes

## Visão geral

Este repositório é uma implementação inicial do TabNews para o curso.dev,
construída com agentes de IA. No estado atual, ele contém apenas uma página
inicial experimental que exibe o nome "Marcell"; não há backend, banco de
dados, autenticação ou integração com a API do TabNews implementados.

## Stack e execução

- Next.js `16.2.12` com App Router
- React `19.2.0`
- TypeScript `5`
- Dependências instaladas com npm; `package-lock.json` deve ser mantido
  consistente com `package.json`
- Node.js `18+` é necessário pelas dependências atuais

Comandos disponíveis:

```bash
npm install       # instala dependências
npm run dev       # inicia o servidor de desenvolvimento
npm run build     # valida e gera o build de produção
npm start         # inicia o build de produção
```

Não há scripts de testes, lint ou formatação configurados atualmente. Use
`npm run build` como validação mínima após alterações no código.

## Estrutura principal

- `app/page.tsx`: página inicial e ponto de entrada da interface.
- `app/layout.tsx`: layout raiz, metadados e idioma `pt-BR`.
- `app/globals.css`: estilos globais e aparência atual da página.
- `package.json`: scripts e dependências.
- `tsconfig.json`: configuração do TypeScript e do Next.js.

## Orientações de alteração

- Prefira componentes e convenções do App Router do Next.js.
- Mantenha a interface e os textos em português do Brasil, salvo requisito
  explícito diferente.
- Reutilize os estilos globais existentes e preserve a estética atual quando
  a tarefa não pedir uma mudança visual.
- Evite adicionar dependências sem necessidade; quando adicionar uma,
  atualize também o lockfile com npm.
- Não edite `next-env.d.ts` manualmente: ele é gerado pelo Next.js.
- Após mudanças relevantes, execute `npm run build` e corrija erros de
  TypeScript ou de compilação antes de concluir.

## Estado conhecido

O projeto está em fase inicial. Ao implementar novas funcionalidades, confirme
primeiro se a tarefa exige persistência, rotas de API, autenticação ou
integração externa, pois nenhuma dessas camadas existe atualmente.
