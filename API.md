# Documentação da API - Sistema de Contatos

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Base URL](#base-url)
- [Autenticação](#autenticação)
- [Endpoints](#endpoints)
  - [Health Check](#health-check)
  - [Listar Contatos](#listar-contatos)
  - [Buscar Contato por ID](#buscar-contato-por-id)
  - [Criar Contato](#criar-contato)
  - [Atualizar Contato](#atualizar-contato)
  - [Deletar Contato](#deletar-contato)
- [Modelos de Dados](#modelos-de-dados)
- [Códigos de Status HTTP](#códigos-de-status-http)
- [Tratamento de Erros](#tratamento-de-erros)
- [Validações](#validações)
- [Exemplos de Uso](#exemplos-de-uso)

---

## Visão Geral

API RESTful para gerenciamento de contatos, desenvolvida com Node.js, Express, TypeScript e Prisma. A API oferece operações CRUD completas com suporte a paginação, busca, filtros e ordenação.

### Características Principais

- ✅ CRUD completo de contatos
- ✅ Paginação e ordenação
- ✅ Busca por nome ou email
- ✅ Filtro por data de criação
- ✅ Validação de telefone internacional
- ✅ Validação de email
- ✅ Tratamento de erros padronizado
- ✅ Health check endpoint

---

## Base URL

```
http://localhost:3001
```

**Nota:** Em produção, substitua pela URL do seu servidor.

---

## Autenticação

Atualmente, a API não requer autenticação. Todos os endpoints são públicos.

---

## Endpoints

### Health Check

Verifica o status da API e a conexão com o banco de dados.

**Endpoint:** `GET /health`

**Resposta de Sucesso (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "database": "connected"
}
```

**Resposta de Erro (503 Service Unavailable):**
```json
{
  "status": "error",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "database": "disconnected"
}
```

---

### Listar Contatos

Retorna uma lista paginada de contatos com suporte a busca, filtros e ordenação.

**Endpoint:** `GET /contacts`

**Query Parameters:**

| Parâmetro | Tipo | Obrigatório | Padrão | Descrição |
|-----------|------|-------------|--------|-----------|
| `q` | string | Não | - | Busca por nome ou email (case-insensitive) |
| `page` | number | Não | 1 | Número da página |
| `pageSize` | number | Não | 10 | Itens por página (máximo: 100) |
| `sort` | string | Não | createdAt | Campo para ordenação: `name`, `email`, `createdAt` |
| `order` | string | Não | asc | Ordem: `asc` ou `desc` |
| `dateFrom` | string | Não | - | Data inicial (ISO 8601) para filtrar por data de criação |
| `dateTo` | string | Não | - | Data final (ISO 8601) para filtrar por data de criação |

**Exemplo de Requisição:**
```http
GET /contacts?q=joão&page=1&pageSize=20&sort=name&order=asc&dateFrom=2024-01-01&dateTo=2024-01-31
```

**Resposta de Sucesso (200 OK):**
```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "João Silva",
      "email": "joao@example.com",
      "phone": "+5511999999999",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "page": 1,
  "pageSize": 20,
  "total": 1
}
```

**Exemplos de Uso:**

```bash
# Listar todos os contatos (primeira página)
GET /contacts

# Buscar contatos por nome ou email
GET /contacts?q=joão

# Paginação
GET /contacts?page=2&pageSize=10

# Ordenação
GET /contacts?sort=name&order=asc

# Filtro por data
GET /contacts?dateFrom=2024-01-01&dateTo=2024-01-31

# Combinação de filtros
GET /contacts?q=joão&page=1&pageSize=20&sort=createdAt&order=desc
```

---

### Buscar Contato por ID

Retorna os detalhes de um contato específico.

**Endpoint:** `GET /contacts/:id`

**Path Parameters:**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `id` | string (UUID) | Sim | ID único do contato |

**Exemplo de Requisição:**
```http
GET /contacts/550e8400-e29b-41d4-a716-446655440000
```

**Resposta de Sucesso (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "+5511999999999",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Resposta de Erro (404 Not Found):**
```json
{
  "error": "NotFound",
  "message": "Contato não encontrado"
}
```

---

### Criar Contato

Cria um novo contato no sistema.

**Endpoint:** `POST /contacts`

**Content-Type:** `application/json`

**Body Parameters:**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `name` | string | Sim | Nome do contato (1-100 caracteres) |
| `email` | string | Sim | Email do contato (deve ser válido e único) |
| `phone` | string | Sim | Telefone no formato internacional (ex: +5511999999999) |

**Exemplo de Requisição:**
```http
POST /contacts
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "+55 11 99999-9999"
}
```

**Resposta de Sucesso (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "+5511999999999",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Resposta de Erro (400 Bad Request) - Validação:**
```json
{
  "error": "ValidationError",
  "message": "Dados inválidos",
  "details": [
    {
      "path": "email",
      "message": "Email inválido"
    },
    {
      "path": "phone",
      "message": "Número de telefone inválido. Use o formato: +código do país número"
    }
  ]
}
```

**Resposta de Erro (409 Conflict) - Email duplicado:**
```json
{
  "error": "Conflict",
  "message": "Email já cadastrado"
}
```

---

### Atualizar Contato

Atualiza um contato existente. Todos os campos são opcionais.

**Endpoint:** `PUT /contacts/:id`

**Path Parameters:**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `id` | string (UUID) | Sim | ID único do contato |

**Content-Type:** `application/json`

**Body Parameters:**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `name` | string | Não | Nome do contato (1-100 caracteres) |
| `email` | string | Não | Email do contato (deve ser válido e único) |
| `phone` | string | Não | Telefone no formato internacional |

**Exemplo de Requisição:**
```http
PUT /contacts/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "name": "João Silva Santos",
  "phone": "+55 11 88888-8888"
}
```

**Resposta de Sucesso (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "João Silva Santos",
  "email": "joao@example.com",
  "phone": "+5511888888888",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

**Resposta de Erro (404 Not Found):**
```json
{
  "error": "NotFound",
  "message": "Contato não encontrado"
}
```

**Resposta de Erro (409 Conflict) - Email duplicado:**
```json
{
  "error": "Conflict",
  "message": "Email já cadastrado"
}
```

---

### Deletar Contato

Remove um contato do sistema.

**Endpoint:** `DELETE /contacts/:id`

**Path Parameters:**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `id` | string (UUID) | Sim | ID único do contato |

**Exemplo de Requisição:**
```http
DELETE /contacts/550e8400-e29b-41d4-a716-446655440000
```

**Resposta de Sucesso (204 No Content):**
```
(sem corpo de resposta)
```

**Resposta de Erro (404 Not Found):**
```json
{
  "error": "NotFound",
  "message": "Contato não encontrado"
}
```

---

## Modelos de Dados

### Contact

Representa um contato no sistema.

```typescript
{
  id: string;           // UUID único do contato
  name: string;         // Nome do contato (1-100 caracteres)
  email: string;        // Email único do contato
  phone: string;        // Telefone normalizado no formato E.164
  createdAt: string;    // Data de criação (ISO 8601)
  updatedAt: string;    // Data da última atualização (ISO 8601)
}
```

### PaginatedResult

Resposta paginada para listagens.

```typescript
{
  data: Contact[];      // Array de contatos
  page: number;         // Página atual
  pageSize: number;    // Itens por página
  total: number;        // Total de registros
}
```

---

## Códigos de Status HTTP

| Código | Descrição | Quando é retornado |
|--------|-----------|-------------------|
| 200 | OK | Requisição bem-sucedida |
| 201 | Created | Contato criado com sucesso |
| 204 | No Content | Contato deletado com sucesso |
| 400 | Bad Request | Erro de validação dos dados |
| 404 | Not Found | Contato não encontrado |
| 409 | Conflict | Email já cadastrado |
| 500 | Internal Server Error | Erro interno do servidor |
| 503 | Service Unavailable | Banco de dados desconectado |

---

## Tratamento de Erros

A API retorna erros em formato JSON padronizado:

### Erro de Validação (400)

```json
{
  "error": "ValidationError",
  "message": "Dados inválidos",
  "details": [
    {
      "path": "campo",
      "message": "Mensagem de erro específica"
    }
  ]
}
```

### Erro de Aplicação (4xx, 5xx)

```json
{
  "error": "CódigoDoErro",
  "message": "Mensagem descritiva do erro"
}
```

### Erro Interno (500)

```json
{
  "error": "InternalError",
  "message": "Erro interno do servidor"
}
```

---

## Validações

### Nome

- **Obrigatório** na criação
- **Tipo:** string
- **Tamanho:** mínimo 1 caractere, máximo 100 caracteres
- **Mensagem de erro:** "Nome é obrigatório" ou "Nome muito longo"

### Email

- **Obrigatório** na criação
- **Tipo:** string
- **Formato:** deve ser um email válido
- **Unicidade:** deve ser único no sistema
- **Mensagem de erro:** "Email inválido" ou "Email já cadastrado"

### Telefone

- **Obrigatório** na criação
- **Tipo:** string
- **Formato:** deve ser um número de telefone válido no formato internacional
- **Normalização:** o telefone é automaticamente normalizado para o formato E.164 (ex: +5511999999999)
- **Validação:** utiliza a biblioteca `libphonenumber-js` para validação
- **Exemplos de formatos aceitos:**
  - `+55 11 99999-9999`
  - `+5511999999999`
  - `+1 (555) 123-4567`
  - `+44 20 7946 0958`
- **Mensagem de erro:** "Telefone é obrigatório" ou "Número de telefone inválido. Use o formato: +código do país número"

### Query Parameters

- **page:** número inteiro positivo (padrão: 1)
- **pageSize:** número inteiro positivo, máximo 100 (padrão: 10)
- **sort:** deve ser um dos valores: `name`, `email`, `createdAt`
- **order:** deve ser `asc` ou `desc` (padrão: `asc`)
- **dateFrom/dateTo:** strings no formato ISO 8601 (ex: `2024-01-15` ou `2024-01-15T10:30:00Z`)

---

## Exemplos de Uso

### cURL

#### Criar um contato
```bash
curl -X POST http://localhost:3001/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "phone": "+55 11 99999-9999"
  }'
```

#### Listar contatos
```bash
curl -X GET "http://localhost:3001/contacts?page=1&pageSize=10&sort=name&order=asc"
```

#### Buscar contato por ID
```bash
curl -X GET http://localhost:3001/contacts/550e8400-e29b-41d4-a716-446655440000
```

#### Atualizar contato
```bash
curl -X PUT http://localhost:3001/contacts/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva Santos",
    "phone": "+55 11 88888-8888"
  }'
```

#### Deletar contato
```bash
curl -X DELETE http://localhost:3001/contacts/550e8400-e29b-41d4-a716-446655440000
```

### JavaScript (Fetch API)

#### Criar um contato
```javascript
const response = await fetch('http://localhost:3001/contacts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'João Silva',
    email: 'joao@example.com',
    phone: '+55 11 99999-9999'
  })
});

const contact = await response.json();
console.log(contact);
```

#### Listar contatos com filtros
```javascript
const params = new URLSearchParams({
  q: 'joão',
  page: '1',
  pageSize: '20',
  sort: 'name',
  order: 'asc'
});

const response = await fetch(`http://localhost:3001/contacts?${params}`);
const result = await response.json();
console.log(result);
```

#### Atualizar contato
```javascript
const response = await fetch('http://localhost:3001/contacts/550e8400-e29b-41d4-a716-446655440000', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'João Silva Santos',
    phone: '+55 11 88888-8888'
  })
});

const contact = await response.json();
console.log(contact);
```

#### Deletar contato
```javascript
const response = await fetch('http://localhost:3001/contacts/550e8400-e29b-41d4-a716-446655440000', {
  method: 'DELETE'
});

if (response.status === 204) {
  console.log('Contato deletado com sucesso');
}
```

### Axios

#### Criar um contato
```javascript
import axios from 'axios';

const contact = await axios.post('http://localhost:3001/contacts', {
  name: 'João Silva',
  email: 'joao@example.com',
  phone: '+55 11 99999-9999'
});

console.log(contact.data);
```

#### Listar contatos
```javascript
import axios from 'axios';

const response = await axios.get('http://localhost:3001/contacts', {
  params: {
    q: 'joão',
    page: 1,
    pageSize: 20,
    sort: 'name',
    order: 'asc'
  }
});

console.log(response.data);
```

---

## Notas Importantes

1. **Formato de Telefone:** O telefone é normalizado automaticamente para o formato E.164. Você pode enviar em qualquer formato válido (com ou sem espaços, parênteses, hífens), mas a resposta sempre virá normalizada.

2. **Email Único:** Cada email pode ser usado apenas uma vez no sistema. Tentativas de criar ou atualizar um contato com um email já existente resultarão em erro 409.

3. **Paginação:** O máximo de itens por página é 100. Valores maiores serão rejeitados.

4. **Busca:** A busca (`q`) procura tanto no nome quanto no email, de forma case-insensitive.

5. **Filtro de Data:** As datas devem estar no formato ISO 8601. O filtro `dateTo` inclui o dia inteiro (até 23:59:59.999).

6. **CORS:** A API está configurada para aceitar requisições de qualquer origem. Em produção, considere restringir isso.

---

## Changelog

### Versão 1.0.0
- Endpoints CRUD completos
- Paginação e ordenação
- Busca e filtros
- Validação de telefone internacional
- Health check endpoint
- Tratamento de erros padronizado

---

## Suporte

Para questões ou problemas, consulte a documentação do projeto ou abra uma issue no repositório.
