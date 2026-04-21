# Sistema de Recados — JWT + PostgreSQL + Docker

Aplicação fullstack com autenticação JWT, banco de dados PostgreSQL e containers Docker.

## Tecnologias

- **Frontend:** HTML, CSS, JavaScript puro (servido via Nginx)
- **Backend:** Node.js + Express + JWT + bcrypt
- **Banco de dados:** PostgreSQL 16
- **Infraestrutura:** Docker + Docker Compose

## Funcionalidades

- Cadastro de usuário com senha criptografada (bcrypt)
- Login com geração de token JWT
- Rotas protegidas por middleware de autenticação
- Recados vinculados ao usuário autenticado
- Frontend com telas de cadastro, login e gestão de recados

## Estrutura do Projeto

```
aula-docker-microservicos/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── init.sql
│   └── src/
│       ├── server.js
│       ├── config/db.js
│       ├── middleware/auth.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── userRoutes.js
│       │   └── recadoRoutes.js
│       └── controllers/
│           ├── authController.js
│           ├── userController.js
│           └── recadoController.js
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── index.html
    ├── style.css
    └── script.js
```

## Como rodar

### Pré-requisitos

- [Docker](https://www.docker.com/) instalado
- [Docker Compose](https://docs.docker.com/compose/) instalado

### Subir os containers

Na raiz do projeto:

```bash
docker compose down -v
docker compose up --build
```

Acesse o frontend em: [http://localhost:8080](http://localhost:8080)

## Rotas da API

| Método | Rota              | Autenticação | Descrição                  |
|--------|-------------------|--------------|----------------------------|
| POST   | /auth/register    | Não          | Cadastrar novo usuário     |
| POST   | /auth/login       | Não          | Fazer login e obter token  |
| GET    | /users/me         | Bearer JWT   | Dados do usuário logado    |
| GET    | /recados          | Bearer JWT   | Listar recados do usuário  |
| POST   | /recados          | Bearer JWT   | Criar novo recado          |

## Testando com curl

**Cadastro:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Seu Nome","email":"seu@email.com","password":"123456"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"seu@email.com","password":"123456"}'
```

**Buscar usuário autenticado:**
```bash
curl http://localhost:3000/users/me \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**Criar recado:**
```bash
curl -X POST http://localhost:3000/recados \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{"texto":"Meu recado autenticado"}'
```
