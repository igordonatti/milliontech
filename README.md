# Milliontech - Fullstack (Frontend + Backend)

Projeto fullstack com:

- `frontend`: React + TypeScript + Material UI
- `backend`: Node.js + TypeScript + TypeORM
- `database`: PostgreSQL
- `infra`: Docker Compose na raiz

## Requisitos

Para rodar localmente:

- Node.js 20+
- npm 10+ (ou compatível)
- PostgreSQL local **ou** Docker

Para rodar via containers:

- Docker
- Docker Compose

## Estrutura

```txt
Milliontech/
├── docker-compose.yml
├── frontend/
│   ├── Dockerfile
│   ├── .env.example
│   └── ...
└── backend/
    ├── Dockerfile
    ├── .env.example
    └── ...
```

## Configuração de ambiente

### Backend

1. Copie o arquivo de exemplo:

```bash
cp backend/.env.example backend/.env
```

2. Ajuste se necessário:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=mydb
JWT_SECRET=supersecret
```

> Quando o backend roda no Docker Compose, `DB_HOST` deve ser `postgres` (isso já é injetado no compose).

### Frontend

1. Copie o arquivo de exemplo:

```bash
cp frontend/.env.example frontend/.env
```

2. Valor padrão:

```env
VITE_API_URL=http://localhost:3000
```

## Como rodar com Docker (recomendado)

Na raiz do projeto:

```bash
docker-compose up -d --build
```

Serviços disponíveis:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000`
- PostgreSQL: `localhost:5432`

Parar os serviços:

```bash
docker-compose down
```

Parar e remover volumes (limpa dados do Postgres):

```bash
docker-compose down -v
```

## Como rodar sem Docker (modo desenvolvimento)

### 1) Banco de dados

Garanta um PostgreSQL rodando localmente com os dados do `.env` do backend.

### 2) Backend

```bash
cd backend
npm install
npm run dev
```

### 3) Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend local padrão: `http://localhost:5173`

## Autenticação

- Usuário fixo: `admin`
- Senha fixa: `admin`
- Endpoint de login: `POST /login`
- Rotas de clientes são protegidas por token JWT.

## Funcionalidades implementadas

- Login
- Cadastro de cliente
- Edição de cliente
- Listagem de clientes
- Geração de PDF da lista de clientes

Campos de cliente:

- Nome
- E-mail
- Telefone
- Endereço

## Endpoints principais do backend

- `POST /login`
- `GET /health`
- `GET /clients`
- `POST /clients`
- `GET /clients/:id`
- `PUT /clients/:id`
- `DELETE /clients/:id`

## Observações

- O backend usa TypeORM com `synchronize: true` (bom para desenvolvimento; em produção use migrations).
- O frontend em container é servido por Nginx.
- O `docker-compose.yml` está na raiz para facilitar inclusão de novos serviços (ex.: frontend adicional, workers, etc.).
