# 🚀 Guia Rápido de Início

## Setup em 5 Minutos

### 1. Clone e Instale
```bash
git clone <repo-url>
cd desafio
npm install
```

### 2. Configure Banco de Dados
```bash
# Inicie PostgreSQL
docker-compose up -d

# Configure backend
cd backend
cp ENV.md .env  # Edite o .env com as variáveis
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 3. Inicie Aplicação
```bash
# Na raiz do projeto
npm run dev
```

Acesse:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Health Check: http://localhost:3001/health

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Inicia tudo
cd backend && npm run dev  # Apenas backend
cd frontend && npm run dev # Apenas frontend

# Banco de Dados
cd backend
npm run db:studio       # Interface visual do banco
npm run db:reset        # Reseta e popula banco

# Testes
npm run test            # Todos os testes
cd backend && npm run test
cd frontend && npm run test
```

## Estrutura

```
desafio/
├── backend/          # API REST (Node + TypeScript)
├── frontend/         # Interface (React + TypeScript)
├── docker-compose.yml # PostgreSQL
└── README.md         # Documentação completa
```

## Próximos Passos

Leia o [README.md](./README.md) completo para:
- Documentação da API
- Seções de engenharia (Spec, Context, Prompt)
- Detalhes de arquitetura
- Guia de deploy

