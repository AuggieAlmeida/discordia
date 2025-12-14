# Discordia Monorepo

Plataforma moderna para gamers com frontend Next.js 15 e backend NestJS. Monorepo com Turborepo e pnpm.

## Estrutura
- apps/frontend: Next.js 15 (App Router)
- apps/backend: NestJS (Fastify)
- packages: Código compartilhado (ui, utils, types, config, hooks)
- infra: DevOps (docker, nginx, monitoring, ci-cd)

## Requisitos
- Node.js 20+
- pnpm 9+

## Variáveis de Ambiente
Copie `.env.example` para `.env` na raiz e preencha conforme necessário.
Principais chaves:
- NEXTAUTH_URL=http://localhost:3000
- NEXTAUTH_SECRET=discordia-dev-secret
- BACKEND_URL=http://localhost:3001
- JWT_SECRET=discordia-dev-secret
- DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET (opcional)

## Desenvolvimento (Turbo + pnpm)
Instalar dependências e rodar apps em paralelo:

```
pnpm install
pnpm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

Rodar apenas um app:
```
pnpm --filter @discordia/frontend dev
pnpm --filter @discordia/backend start:dev
```

Build:
```
pnpm run build
```

Limpar builds:
```
pnpm run clean
```

## Docker
Arquivos:
- apps/frontend/Dockerfile
- apps/backend/Dockerfile
- infra/docker/docker-compose.dev.yml
- infra/docker/docker-compose.prod.yml

### Ambiente de desenvolvimento
```
cd infra/docker
cp ../../.env.example ../../.env
docker compose -f docker-compose.dev.yml up --build
```
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### Ambiente de produção (local)
```
cd infra/docker
cp ../../.env.example ../../.env
# edite .env com credenciais reais
docker compose -f docker-compose.prod.yml up --build -d
```

## Endpoints relevantes
- POST /auth/register
- POST /auth/login
- POST /auth/forgot-password

## Notas
- CORS já configurado no backend para http://localhost:3000
- NextAuth está configurado e as telas de Login/Registro est��o acessíveis via Navbar.


