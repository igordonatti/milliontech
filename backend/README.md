# Backend API - Node.js + TypeORM + PostgreSQL

API RESTful desenvolvida em Node.js puro com TypeScript, TypeORM e PostgreSQL.

## 🚀 Tecnologias

- **Node.js** (puro, sem frameworks)
- **TypeScript**
- **TypeORM**
- **PostgreSQL**
- **JWT** para autenticação
- **Docker** e **Docker Compose**

## 📋 Pré-requisitos

- Node.js 20+ (para desenvolvimento local)
- Docker e Docker Compose (para rodar com containers)
- PostgreSQL (opcional, se não usar Docker)

## 🐳 Rodando com Docker Compose (Recomendado)

> O arquivo `docker-compose.yml` fica na raiz do projeto (um nível acima de `backend/`).

### 1. Subir os serviços

```bash
cd ..
docker-compose up -d
```

Isso irá:
- Criar e iniciar o container do PostgreSQL
- Criar e iniciar o container do backend
- Configurar automaticamente a comunicação entre eles

### 2. Verificar logs

```bash
# Logs de todos os serviços
cd ..
docker-compose logs -f

# Logs apenas do backend
docker-compose logs -f backend

# Logs apenas do PostgreSQL
docker-compose logs -f postgres
```

### 3. Parar os serviços

```bash
cd ..
docker-compose down
```

### 4. Parar e remover volumes (limpar dados do banco)

```bash
cd ..
docker-compose down -v
```

## 💻 Desenvolvimento Local

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o `.env` com suas configurações:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=mydb
JWT_SECRET=supersecret
```

### 3. Garantir que o PostgreSQL está rodando

Se estiver usando Docker Compose apenas para o PostgreSQL:

```bash
cd ..
docker-compose up -d postgres
```

Ou use um PostgreSQL local instalado.

### 4. Rodar em modo desenvolvimento

```bash
npm run dev
```

### 5. Build para produção

```bash
npm run build
npm start
```

## 📡 Endpoints da API

### Autenticação

#### `POST /login`
Login com credenciais fixas.

**Body:**
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Resposta:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Clientes (Protegido - requer token)

Todas as rotas abaixo precisam do header:
```
Authorization: Bearer <token>
```

#### `GET /clients`
Lista todos os clientes.

#### `POST /clients`
Cria um novo cliente.

**Body:**
```json
{
  "name": "Fulano Silva",
  "email": "fulano@example.com",
  "phone": "11999999999"
}
```

#### `GET /clients/:id`
Busca um cliente por ID.

#### `PUT /clients/:id`
Atualiza um cliente.

**Body (todos os campos são opcionais):**
```json
{
  "name": "Nome Atualizado",
  "email": "novo@email.com",
  "phone": "11888888888"
}
```

#### `DELETE /clients/:id`
Remove um cliente.

### Health Check

#### `GET /health`
Verifica se a API está funcionando.

## 🧪 Testando a API

### Exemplo com curl

```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}' | jq -r '.token')

# 2. Criar cliente
curl -X POST http://localhost:3000/clients \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"João Silva","email":"joao@example.com","phone":"11999999999"}'

# 3. Listar clientes
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/clients

# 4. Health check
curl http://localhost:3000/health
```

## 📁 Estrutura do Projeto

```
backend/
├── src/
│   ├── config/          # Configurações (auth, etc)
│   ├── controllers/     # Controllers (lógica HTTP)
│   ├── entities/        # Entidades TypeORM
│   ├── middlewares/     # Middlewares (auth, etc)
│   ├── routes/          # Rotas e roteador
│   ├── services/        # Services (lógica de negócio)
│   ├── types/           # Tipos TypeScript
│   ├── utils/           # Utilitários
│   ├── data-source.ts   # Configuração TypeORM
│   └── server.ts        # Entry point
├── dist/                # Código compilado (gerado)
├── Dockerfile
├── .env.example
├── package.json
└── tsconfig.json
```

Na raiz do projeto:

```
docker-compose.yml
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Roda em modo desenvolvimento com hot reload
- `npm run build` - Compila TypeScript para JavaScript
- `npm start` - Roda a aplicação compilada

## 📝 Notas

- O banco de dados é criado automaticamente pelo TypeORM (`synchronize: true`)
- As credenciais de login são fixas: `admin` / `admin`
- O JWT expira em 1 hora
- Em produção, altere o `JWT_SECRET` no `.env`
