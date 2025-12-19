# Backend - API REST

API REST desenvolvida com Node.js, TypeScript, Express e Prisma.

## Estrutura

```
src/
├── controllers/    # Controladores REST
├── services/       # Lógica de negócio
├── routes/         # Definição de rotas
├── validators/     # Schemas de validação (Zod)
├── middleware/     # Middlewares (error handler)
└── __tests__/      # Testes unitários
```

## Scripts

- `npm run dev` - Inicia servidor em modo desenvolvimento
- `npm run build` - Compila TypeScript para JavaScript
- `npm run start` - Inicia servidor de produção
- `npm run test` - Executa testes
- `npm run db:migrate` - Executa migrações do Prisma
- `npm run db:generate` - Gera Prisma Client
- `npm run db:seed` - Popula banco com dados iniciais
- `npm run db:studio` - Abre Prisma Studio (GUI do banco)
- `npm run db:reset` - Reseta banco e executa migrações + seed

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do backend:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/contacts_db?schema=public"
PORT=3001
```

## Setup Inicial

1. Instale dependências: `npm install`
2. Configure `.env` com `DATABASE_URL`
3. Gere Prisma Client: `npm run db:generate`
4. Execute migrações: `npm run db:migrate`
5. Popule banco: `npm run db:seed`
6. Inicie servidor: `npm run dev`

