# 🧠 Context Challenge - Cadastro de Contatos


Aplicação full-stack de cadastro de contatos desenvolvida para demonstrar engenharia de software, clareza contextual e raciocínio técnico.

## 📋 Índice

- [Stack Tecnológica](#-stack-tecnológica)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Execução](#-instalação-e-execução)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [API REST](#-api-rest)
- [Funcionalidades Implementadas](#-funcionalidades-implementadas)
- [Spec Engineering](#-spec-engineering)
- [Context Engineering](#-context-engineering)
- [Prompt Engineering](#-prompt-engineering)
- [CI/CD e Deploy](#-cicd-e-deploy)

## 🛠️ Stack Tecnológica

### Backend
- **Node.js** + **TypeScript**
- **Express.js** - Framework web
- **Prisma** - ORM para PostgreSQL
- **Zod** - Validação de schemas
- **Vitest** - Framework de testes

### Frontend
- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Axios** - Cliente HTTP
- **Zod** - Validação de formulários
- **Vitest** + **Testing Library** - Testes

### DevOps
- **Docker Compose** - Containerização do PostgreSQL
- **ESLint** + **Prettier** - Linting e formatação

## 📁 Estrutura do Projeto

```
desafio/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Controladores REST
│   │   ├── services/        # Lógica de negócio
│   │   ├── routes/          # Rotas da API
│   │   ├── validators/      # Schemas Zod
│   │   ├── middleware/      # Error handling
│   │   └── __tests__/       # Testes unitários
│   ├── prisma/
│   │   ├── schema.prisma    # Schema do banco
│   │   └── seed.ts          # Dados iniciais
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── types/           # TypeScript types
│   │   └── __tests__/       # Testes
│   └── package.json
├── docker-compose.yml       # PostgreSQL container
└── README.md
```

## 📦 Pré-requisitos

- **Node.js** 18+ e npm
- **Docker** e **Docker Compose** (para PostgreSQL)
- **Git**

## 🚀 Instalação e Execução

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd desafio
```

### 2. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta `backend/`:

```bash
cd backend
cp .env.example .env
```

O arquivo `.env` deve conter:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/contacts_db?schema=public"
PORT=3001
```

### 3. Inicie o PostgreSQL com Docker

```bash
# Na raiz do projeto
docker-compose up -d
```

### 4. Instale as dependências

```bash
# Na raiz do projeto
npm install

# Ou instale separadamente
cd backend && npm install
cd ../frontend && npm install
```

### 5. Configure o banco de dados

```bash
cd backend

# Gere o Prisma Client
npm run db:generate

# Execute as migrações
npm run db:migrate

# Popule o banco com dados iniciais
npm run db:seed
```

### 6. Execute a aplicação

**Opção 1: Executar tudo junto (raiz do projeto)**
```bash
npm run dev
```

**Opção 2: Executar separadamente**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

A aplicação estará disponível em:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001

## 📜 Scripts Disponíveis

### Raiz do Projeto
- `npm run dev` - Inicia backend e frontend simultaneamente
- `npm run build` - Build de produção
- `npm run test` - Executa todos os testes

### Backend
- `npm run dev` - Inicia servidor em modo desenvolvimento
- `npm run build` - Compila TypeScript
- `npm run start` - Inicia servidor de produção
- `npm run test` - Executa testes
- `npm run db:migrate` - Executa migrações
- `npm run db:seed` - Popula banco com dados iniciais
- `npm run db:studio` - Abre Prisma Studio

### Frontend
- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run preview` - Preview do build
- `npm run test` - Executa testes
- `npm run lint` - Executa ESLint

## 🔌 API REST

### Base URL
```
http://localhost:3001
```

### Endpoints

#### `GET /contacts`
Lista contatos com paginação e busca.

**Query Parameters:**
- `q` (opcional): Termo de busca (nome ou email)
- `page` (opcional, padrão: 1): Número da página
- `pageSize` (opcional, padrão: 10, máx: 100): Itens por página
- `sort` (opcional): Campo para ordenação (`name`, `email`, `createdAt`)
- `order` (opcional, padrão: `asc`): Ordem (`asc` ou `desc`)
- `dateFrom` (opcional): Data inicial para filtro (formato: `YYYY-MM-DD`)
- `dateTo` (opcional): Data final para filtro (formato: `YYYY-MM-DD`)

**Exemplo:**
```bash
GET /contacts?q=ana&page=1&pageSize=10&sort=name&order=asc&dateFrom=2024-01-01&dateTo=2024-12-31
```

**Resposta:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Ana Silva",
      "email": "ana@example.com",
      "phone": "+55 11 99999-9999",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "page": 1,
  "pageSize": 10,
  "total": 42
}
```

#### `GET /contacts/:id`
Busca um contato por ID.

**Resposta:**
```json
{
  "id": "uuid",
  "name": "Ana Silva",
  "email": "ana@example.com",
  "phone": "+55 11 99999-9999",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### `POST /contacts`
Cria um novo contato.

**Body:**
```json
{
  "name": "Ana Silva",
  "email": "ana@example.com",
  "phone": "+55 11 99999-9999"
}
```

**Resposta:** `201 Created` com o contato criado

#### `PUT /contacts/:id`
Atualiza um contato existente.

**Body:** (todos os campos opcionais)
```json
{
  "name": "Ana Silva Santos",
  "email": "ana.santos@example.com",
  "phone": "+55 11 88888-8888"
}
```

**Resposta:** Contato atualizado

#### `DELETE /contacts/:id`
Exclui um contato.

**Resposta:** `204 No Content`

### Códigos de Status HTTP

- `200` - Sucesso
- `201` - Criado com sucesso
- `204` - Excluído com sucesso
- `400` - Erro de validação
- `404` - Não encontrado
- `409` - Conflito (email duplicado)
- `500` - Erro interno do servidor

### Exemplos de Erro

**Validação (400):**
```json
{
  "error": "ValidationError",
  "message": "Dados inválidos",
  "details": [
    {
      "path": "email",
      "message": "Email inválido"
    }
  ]
}
```

**Não encontrado (404):**
```json
{
  "error": "NotFound",
  "message": "Contato não encontrado"
}
```

**Conflito (409):**
```json
{
  "error": "Conflict",
  "message": "Email já cadastrado"
}
```

## ✅ Funcionalidades Implementadas

### Obrigatórias ✅
- [x] CRUD completo de contatos
- [x] Busca por nome/email com paginação
- [x] Validação server-side com Zod
- [x] Tipagem forte em TypeScript
- [x] Frontend React com formulário e lista
- [x] Validação inline no frontend
- [x] Feedback de loading e erro
- [x] Migrações Prisma versionadas
- [x] Seed com 10 contatos
- [x] ESLint + Prettier configurados
- [x] README completo

### Opcionais ✅
- [x] Ordenação (`sort` e `order`)
- [x] Ordenação por nome (A-Z / Z-A)
- [x] Ordenação por data de criação (mais recentes / mais antigos)
- [x] Filtro por intervalo de datas (`dateFrom` e `dateTo`)
- [x] Testes unitários (backend e frontend)
- [x] Docker Compose com PostgreSQL
- [x] Estrutura modular e escalável
- [x] CI/CD (GitHub Actions)
- [x] Deploy (Vercel/Render)

### Não Implementadas
- [ ] Testes E2E

## 🧠 Spec Engineering

### Assunções Explícitas

1. **Paginação:**
   - Página padrão: `1`
   - Tamanho padrão: `10` itens
   - Tamanho máximo: `100` itens por página

2. **Formato de Telefone:**
   - Aceita qualquer formato (sem validação de padrão específico)
   - Máximo de 20 caracteres
   - Decisão: Flexibilidade para diferentes formatos internacionais

3. **Unicidade de Email:**
   - Email é único no sistema (constraint no banco)
   - Tentativa de criar/atualizar com email duplicado retorna `409 Conflict`

4. **Busca:**
   - Busca case-insensitive
   - Busca em `name` e `email` simultaneamente (OR)
   - Não busca em `phone`

5. **Ordenação:**
   - Campos disponíveis: `name`, `email`, `createdAt`
   - Ordem padrão: `asc`
   - Se não especificado, ordena por `createdAt desc`
   - Interface permite alternar entre A-Z / Z-A para nome
   - Interface permite alternar entre mais recentes / mais antigos para data

6. **Filtro por Data:**
   - Parâmetros `dateFrom` e `dateTo` permitem filtrar contatos por intervalo de criação
   - Formato: `YYYY-MM-DD`
   - `dateFrom`: inclui contatos criados a partir desta data (inclusive)
   - `dateTo`: inclui contatos criados até esta data (inclusive, até 23:59:59)
   - Ambos os parâmetros são opcionais e podem ser usados independentemente

### Perguntas que Faria ao Time

1. **Regras de Negócio:**
   - Deve haver limite de contatos por usuário? (assumindo multi-tenancy futuro)
   - Telefone deve ser validado com regex específico? (ex: E.164)
   - Deve haver soft delete ou exclusão permanente?

2. **Performance:**
   - Qual o volume esperado de contatos? (impacta estratégia de indexação)
   - Busca deve ser full-text ou LIKE simples? (PostgreSQL full-text search)
   - Precisa de cache? (Redis para listagens frequentes)

3. **Segurança:**
   - Precisa de autenticação/autorização?
   - Rate limiting necessário?
   - CORS deve ser restrito a domínios específicos?

4. **Integração:**
   - Haverá integração com serviços externos? (ex: validação de email, SMS)
   - Precisa de webhooks para eventos? (contato criado/atualizado)

### Mini-ADRs (Architectural Decision Records)

#### ADR 1: Escolha do ORM - Prisma vs Knex vs TypeORM

**Contexto:**
Precisávamos de um ORM para gerenciar o banco PostgreSQL com tipagem forte em TypeScript.

**Alternativas Consideradas:**
1. **Prisma:** ORM moderno com tipagem automática, migrations integradas
2. **Knex:** Query builder leve, mais flexível para queries complexas
3. **TypeORM:** ORM tradicional, decorators, suporte a múltiplos bancos

**Decisão:**
Escolhemos **Prisma** pela tipagem automática, developer experience superior e migrations versionadas.

**Consequências:**
- ✅ **Positivas:**
  - Tipagem automática do Prisma Client
  - Migrations versionadas e rollback fácil
  - Prisma Studio para visualização de dados
  - Schema como fonte única da verdade
- ❌ **Negativas:**
  - Menos flexibilidade para queries raw complexas
  - Curva de aprendizado inicial
  - Dependência do Prisma Client (tamanho do bundle em edge functions)

---

#### ADR 2: Validação - Zod vs Yup vs class-validator

**Contexto:**
Precisávamos validar dados de entrada tanto no backend quanto no frontend.

**Alternativas Consideradas:**
1. **Zod:** Schema-first, TypeScript-first, inferência de tipos
2. **Yup:** Popular, maduro, mas menos integrado com TypeScript
3. **class-validator:** Baseado em decorators, comum em NestJS

**Decisão:**
Escolhemos **Zod** pela inferência automática de tipos TypeScript e reutilização entre frontend/backend.

**Consequências:**
- ✅ **Positivas:**
  - Um único schema usado em frontend e backend
  - Tipos inferidos automaticamente (`z.infer<typeof schema>`)
  - Mensagens de erro customizáveis
  - Validação runtime + type safety
- ❌ **Negativas:**
  - Bundle size maior no frontend (mitigado com tree-shaking)
  - Menos maduro que Yup (mas suficiente para o caso)

---

#### ADR 3: Estrutura de Pastas - Modular vs Monolítico

**Contexto:**
Organização do código backend para facilitar manutenção e escalabilidade.

**Alternativas Consideradas:**
1. **Modular por domínio:** `src/contacts/` (controller, service, routes juntos)
2. **Separação por camada:** `src/controllers/`, `src/services/`, `src/routes/`
3. **Feature-based:** Cada feature em sua própria pasta completa

**Decisão:**
Escolhemos **separação por camada** para este projeto pequeno, mas com estrutura que permite evoluir para modular.

**Consequências:**
- ✅ **Positivas:**
  - Fácil localizar código por responsabilidade
  - Padrão claro para novos desenvolvedores
  - Permite evoluir para estrutura modular quando necessário
- ❌ **Negativas:**
  - Para projetos grandes, pode gerar "busca" entre pastas
  - Menos coesão por domínio (mitigado com boa organização de imports)

---

#### ADR 4: Tratamento de Erros - Custom Error Handler

**Contexto:**
Padronizar respostas de erro da API com códigos HTTP corretos.

**Alternativas Consideradas:**
1. **Middleware centralizado:** `errorHandler` único
2. **Try-catch em cada controller:** Mais verboso, menos DRY
3. **Biblioteca externa:** `http-errors`, `express-async-errors`

**Decisão:**
Criamos **middleware centralizado** com classe `AppError` customizada.

**Consequências:**
- ✅ **Positivas:**
  - Respostas de erro consistentes
  - Fácil adicionar logging estruturado
  - Separação de concerns (validação Zod vs erros de negócio)
- ❌ **Negativas:**
  - Precisa garantir que todos os erros sejam capturados
  - Requer disciplina para usar `AppError` corretamente

## 🌐 Context Engineering

### Escalabilidade

#### Cenário: 1 Milhão de Contatos

**Problemas Identificados:**
1. **Paginação Offset:** `LIMIT/OFFSET` fica lento com grandes offsets
2. **Busca Full-Table Scan:** Busca sem índices adequados
3. **Memória:** Carregar muitos registros em memória

**Soluções Implementadas:**
- ✅ **Índices no banco:**
  ```prisma
  @@index([email])
  @@index([name])
  ```
- ✅ **Paginação com limites:** Máximo de 100 itens por página
- ✅ **Busca case-insensitive:** Usando `mode: 'insensitive'` do Prisma

**Melhorias Futuras:**
1. **Keyset Pagination (Cursor-based):**
   ```typescript
   // Em vez de OFFSET, usar:
   where: { createdAt: { lt: lastCursor } }
   ```
   - Performance constante independente da página
   - Evita problemas de consistência (novos registros entre páginas)

2. **Full-Text Search:**
   ```sql
   -- PostgreSQL full-text search
   CREATE INDEX contacts_search_idx ON contacts 
   USING gin(to_tsvector('portuguese', name || ' ' || email));
   ```

3. **Cache Strategy:**
   - **Redis** para listagens frequentes (ex: primeira página)
   - TTL de 5 minutos
   - Invalidação em write operations

4. **Read Replicas:**
   - Separar leitura e escrita
   - Prisma suporta múltiplas conexões

#### Arquitetura Proposta para Escala

```
┌─────────┐     ┌──────────┐     ┌─────────────┐
│ Client  │────▶│   API    │────▶│  PostgreSQL │
└─────────┘     └──────────┘     └─────────────┘
                       │                 │
                       │                 ▼
                       │          ┌─────────────┐
                       │          │ Read Replica│
                       │          └─────────────┘
                       │
                       ▼
                ┌─────────────┐
                │    Redis    │
                │   (Cache)   │
                └─────────────┘
```

### Confiabilidade

#### Transações e Idempotência

**Problema:** Operações que devem ser atômicas ou idempotentes.

**Soluções:**

1. **Transações Prisma:**
   ```typescript
   await prisma.$transaction(async (tx) => {
     const contact = await tx.contact.create({ data });
     await tx.auditLog.create({ action: 'CREATE', contactId: contact.id });
   });
   ```

2. **Idempotência em Updates:**
   - PUT é idempotente por natureza (mesmo input = mesmo resultado)
   - Podemos adicionar `idempotency-key` header:
     ```typescript
     // Cache do resultado por 24h usando idempotency-key
     const cached = await redis.get(`idempotency:${key}`);
     if (cached) return JSON.parse(cached);
     ```

3. **Retry Strategy:**
   - Para operações críticas, implementar retry com exponential backoff
   - Usar biblioteca como `p-retry`

#### Tratamento de Falhas

**Estratégias Implementadas:**
- ✅ Error handler centralizado
- ✅ Validação de entrada (Zod)
- ✅ Tratamento de erros do Prisma (P2002 para duplicatas)

**Melhorias Futuras:**
1. **Circuit Breaker:**
   - Para chamadas externas (se houver)
   - Prevenir cascata de falhas

2. **Dead Letter Queue:**
   - Para operações assíncronas que falharam
   - Retry automático ou análise manual

3. **Health Checks:**
   ```typescript
   GET /health
   {
     "status": "ok",
     "database": "connected",
     "timestamp": "2024-01-01T00:00:00Z"
   }
   ```

### Evolução: Adicionar `Company` (1:N)

**Cenário:** Adicionar relacionamento onde um contato pertence a uma empresa.

**Abordagem Sem Quebrar API:**

1. **Fase 1: Adicionar campo opcional**
   ```prisma
   model Contact {
     // ... campos existentes
     companyId String?
     company   Company? @relation(fields: [companyId], references: [id])
   }
   
   model Company {
     id        String    @id @default(uuid())
     name      String
     contacts  Contact[]
   }
   ```

2. **API Backward Compatible:**
   - `POST /contacts` aceita `companyId` opcional
   - `GET /contacts` retorna `company` (se existir)
   - Versão da API: `/v1/contacts` (preparação para v2)

3. **Migração Gradual:**
   ```typescript
   // Endpoint novo (opcional)
   POST /contacts/:id/company
   // Mantém endpoint antigo funcionando
   ```

4. **Estratégia de Versionamento:**
   - Header `Accept: application/vnd.api+json;version=1`
   - Ou subdomínio: `api-v1.example.com`

**Exemplo de Evolução:**

```typescript
// Schema evoluído
model Contact {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  phone     String
  companyId String?
  company   Company? @relation(fields: [companyId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Service atualizado (backward compatible)
async create(data: CreateContactInput & { companyId?: string }) {
  return await prisma.contact.create({ data });
}
```

### Observabilidade

#### Logs Estruturados

**Implementação Atual:**
- Console.log básico

**Melhorias Propostas:**

1. **Winston/Pino:**
   ```typescript
   import pino from 'pino';
   
   const logger = pino({
     level: process.env.LOG_LEVEL || 'info',
     formatters: {
       level: (label) => ({ level: label }),
     },
   });
   
   logger.info({ contactId, action: 'CREATE' }, 'Contact created');
   ```

2. **Correlação de Requests:**
   ```typescript
   // Middleware para gerar requestId
   app.use((req, res, next) => {
     req.id = crypto.randomUUID();
     res.setHeader('X-Request-ID', req.id);
     next();
   });
   ```

3. **Métricas:**
   - **Prometheus** + **Grafana**
   - Métricas: requests/segundo, latência, erros
   - Alertas para p95 > 500ms

4. **Tracing:**
   - **OpenTelemetry** para distributed tracing
   - Correlação entre serviços (se evoluir para microserviços)

#### Exemplo de Log Estruturado

```json
{
  "timestamp": "2024-01-01T00:00:00Z",
  "level": "info",
  "requestId": "abc-123",
  "method": "POST",
  "path": "/contacts",
  "statusCode": 201,
  "duration": 45,
  "contactId": "uuid",
  "message": "Contact created"
}
```

## 🤖 Prompt Engineering

### Como Usei IA no Desenvolvimento

Utilizei **Cursor** (com modelo Claude) como copiloto durante todo o desenvolvimento, seguindo a filosofia de **IA como acelerador, não substituto**.

### Prompts que Geraram Valor

#### Prompt 1: Componente React com Validação
```
Crie um componente ContactForm em React + TypeScript que:
1. Aceita um contact opcional (para edição)
2. Valida campos com Zod (name, email, phone)
3. Mostra erros inline
4. Tem estados de loading e submit
5. Chama onSubmit callback
```

**Resultado:** Componente funcional com validação Zod e feedback visual.

**Revisão Manual:**
- ✅ Validação funcionando
- ✅ Estados corretos
- ⚠️ Ajustei estilos CSS manualmente
- ⚠️ Adicionei tratamento de cancelamento de edição
- ⚠️ Melhorei acessibilidade (labels, aria-labels)

**Aceito:** Sim, com refinamentos de UX.

---

#### Prompt 2: Estrutura de Testes
```
Crie um teste unitário para ContactService que:
1. Testa criação de contato
2. Testa paginação
3. Usa Vitest
4. Limpa banco antes/depois de cada teste
```

**Resultado:** Teste básico com setup/teardown.

**Revisão Manual:**
- ✅ Estrutura correta
- ⚠️ Adicionei mais casos de teste manualmente
- ⚠️ Melhorei assertions
- ⚠️ Adicionei tratamento de erros nos testes

**Aceito:** Sim, expandido manualmente.

### Checklist de Revisão Manual

Para cada código gerado por IA, segui este checklist:

#### ✅ Tipagem TypeScript
- [x] Todos os tipos explícitos ou inferidos corretamente
- [x] Sem `any` desnecessários
- [x] Interfaces bem definidas

#### ✅ Segurança
- [x] Validação de entrada (Zod)
- [x] Sanitização de dados (se necessário)
- [x] CORS configurado corretamente
- [x] Sem SQL injection (Prisma protege)
- [x] Sem XSS (React escapa por padrão)

#### ✅ Tratamento de Erros
- [x] Try-catch em operações assíncronas
- [x] Mensagens de erro claras
- [x] Códigos HTTP corretos
- [x] Logging de erros (para debug)

#### ✅ Edge Cases
- [x] Email duplicado (409 Conflict)
- [x] Contato não encontrado (404)
- [x] Validação de campos vazios
- [x] Paginação com página inválida
- [x] Busca vazia retorna todos

#### ✅ Performance
- [x] Índices no banco de dados
- [x] Paginação implementada
- [x] Queries otimizadas (sem N+1)

#### ✅ UX/UI
- [x] Feedback de loading
- [x] Mensagens de erro visíveis
- [x] Validação inline
- [x] Confirmação antes de excluir

#### ✅ Código Limpo
- [x] Nomes descritivos
- [x] Funções pequenas e focadas
- [x] Sem código duplicado
- [x] Comentários onde necessário

### Lições Aprendidas

1. **IA é Excelente para:**
   - Estrutura inicial de código
   - Boilerplate (schemas, tipos)
   - Sugestões de padrões
   - Documentação básica

2. **IA Precisa de Revisão para:**
   - Lógica de negócio específica
   - Otimizações de performance
   - Tratamento de edge cases
   - Acessibilidade
   - Segurança (validações adicionais)

3. **Workflow Ideal:**
   ```
   Prompt → Geração → Revisão Manual → Testes → Commit
   ```

4. **Prompts Efetivos:**
   - Específicos e contextuais
   - Incluem requisitos técnicos
   - Pedem exemplos quando necessário
   - Iterativos (refinar baseado no resultado)

## 🧪 Testes

### Executar Testes

```bash
# Backend
cd backend
npm run test

# Frontend
cd frontend
npm run test

# Todos
npm run test  # Na raiz
```

### Cobertura Atual

- ✅ Teste unitário de service (backend)
- ✅ Teste de componente React (frontend)

## 🐳 Docker

### Comandos Úteis

```bash
# Iniciar PostgreSQL
docker-compose up -d

# Ver logs
docker-compose logs -f postgres

# Parar
docker-compose down

# Parar e remover volumes (limpar dados)
docker-compose down -v
```

## 📝 Variáveis de Ambiente

### Backend (.env)

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/contacts_db?schema=public"
PORT=3001
```

### Frontend

Não requer variáveis de ambiente no momento (API URL via proxy do Vite).

Para produção, configure:
```env
VITE_API_URL=https://seu-backend-url.com
```

## 🚀 CI/CD e Deploy

### GitHub Actions

O projeto inclui workflows do GitHub Actions para CI/CD:

#### CI (Continuous Integration)

O workflow `.github/workflows/ci.yml` executa automaticamente:
- Testes do backend (com PostgreSQL em container)
- Testes do frontend
- Build do backend
- Build do frontend

**Triggers:**
- Push para branches `main` ou `develop`
- Pull requests para `main` ou `develop`

#### Deploy do Backend (Render)

O workflow `.github/workflows/deploy-backend.yml` faz deploy automático do backend no Render.

**Configuração necessária:**

1. Crie um serviço no Render (Web Service)
2. Configure os seguintes secrets no GitHub:
   - `RENDER_API_KEY`: Sua API key do Render
   - `RENDER_SERVICE_ID_BACKEND`: ID do serviço do backend no Render

**Como obter os valores:**
- `RENDER_API_KEY`: Gere em https://dashboard.render.com/account/api-keys
- `RENDER_SERVICE_ID_BACKEND`: Encontre no URL do serviço: `https://dashboard.render.com/web/[SERVICE_ID]`

**Nota:** As migrações do Prisma devem ser executadas manualmente no Render ou via webhook após o deploy.

#### Deploy do Frontend (Vercel)

O workflow `.github/workflows/deploy-frontend.yml` faz deploy automático do frontend no Vercel.

**Configuração necessária:**

1. Crie um projeto no Vercel
2. Configure os seguintes secrets no GitHub:
   - `VERCEL_TOKEN`: Token de autenticação do Vercel
   - `VERCEL_ORG_ID`: ID da organização no Vercel
   - `VERCEL_PROJECT_ID`: ID do projeto no Vercel
   - `VITE_API_URL`: URL da API do backend (para produção)

**Como obter os valores:**

1. **VERCEL_TOKEN:**
   - Acesse https://vercel.com/account/tokens
   - Clique em "Create Token"
   - Dê um nome descritivo (ex: "GitHub Actions Deploy")
   - Copie o token gerado (você só verá ele uma vez!)

2. **VERCEL_ORG_ID e VERCEL_PROJECT_ID:**
   - **Opção 1 (Recomendada):** Execute localmente:
     ```bash
     cd frontend
     npm install -g vercel
     vercel login
     vercel link
     ```
     Isso criará um arquivo `.vercel/project.json` com os IDs necessários.
   
   - **Opção 2:** No dashboard do Vercel:
     - Acesse seu projeto no Vercel
     - Vá em Settings → General
     - O `Project ID` está visível na página
     - O `Org ID` está na URL: `https://vercel.com/[ORG_ID]/[PROJECT_NAME]`

3. **VITE_API_URL:**
   - URL do backend em produção (ex: `https://seu-backend.onrender.com`)

**Configurar secrets no GitHub:**
1. Vá para o repositório no GitHub
2. Clique em **Settings** → **Secrets and variables** → **Actions**
3. Clique em **New repository secret**
4. Adicione cada secret listado acima com os nomes exatos:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
   - `VITE_API_URL`

**⚠️ Importante:** 
- Certifique-se de que todos os secrets estão configurados antes de fazer push para a branch `main`
- O workflow falhará se algum secret estiver faltando ou vazio
- Os secrets são sensíveis e não devem ser commitados no código

**Triggers de Deploy:**
- Backend: Push para `main` quando há mudanças em `backend/**`
- Frontend: Push para `main` quando há mudanças em `frontend/**`

## 📄 Licença

Este projeto foi desenvolvido como parte de um desafio técnico.

## 👤 Wesley da rocha silva

Desenvolvido com foco em **engenharia de software, clareza contextual e raciocínio técnico**.

---

**Nota Final:** Este projeto demonstra não apenas execução técnica, mas **pensamento estruturado, decisões arquiteturais conscientes e uso inteligente de ferramentas de IA como acelerador do desenvolvimento**.

