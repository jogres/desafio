# Frontend - React + TypeScript

Interface desenvolvida com React 18, TypeScript e Vite.

## Estrutura

```
src/
├── components/     # Componentes React
├── services/       # Cliente API (Axios)
├── types/          # TypeScript types
└── __tests__/      # Testes
```

## Scripts

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run preview` - Preview do build de produção
- `npm run test` - Executa testes
- `npm run lint` - Executa ESLint

## Setup

1. Instale dependências: `npm install`
2. Inicie servidor: `npm run dev`
3. Acesse: http://localhost:3000

## Proxy API

O Vite está configurado para fazer proxy de `/api` para `http://localhost:3001`.

