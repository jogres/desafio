# Variáveis de Ambiente

Crie um arquivo `.env` na raiz do backend com o seguinte conteúdo:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/contacts_db?schema=public"
PORT=3001
```

## Descrição

- `DATABASE_URL`: String de conexão do PostgreSQL
  - Formato: `postgresql://usuario:senha@host:porta/database?schema=public`
  - Padrão Docker: `postgresql://postgres:postgres@localhost:5432/contacts_db?schema=public`

- `PORT`: Porta do servidor Express
  - Padrão: `3001`

## Exemplo para Produção

```env
DATABASE_URL="postgresql://user:password@db.example.com:5432/contacts_db?schema=public&sslmode=require"
PORT=3001
NODE_ENV=production
```

