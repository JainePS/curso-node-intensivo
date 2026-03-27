# Curso Node Intensivo

Projeto base do curso com **Bun + TypeScript**.

## Requisitos

- [Bun](https://bun.sh) instalado (versao recomendada: 1.3+)

## Instalacao

```bash
bun install
```

## Executar o projeto

```bash
bun run index.ts
```

## Desenvolvimento

Executar em modo watch:

```bash
bun --watch index.ts
```

Validar tipagem:

```bash
bunx tsc --noEmit
```

Rodar lint:

```bash
bunx eslint .
```

## Estrutura inicial

- `index.ts`: ponto de entrada da aplicacao.
- `tsconfig.json`: configuracoes do TypeScript.
- `eslint.config.ts`: regras de lint do projeto.

## Observacao

Este projeto foi iniciado com `bun init`.
