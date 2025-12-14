# 🎮 Discordia — Plataforma de Jogos e Comunidade Online

**Discordia** é uma plataforma moderna para gamers, combinando comunidade, loja e sistema de servidores em um ecossistema unificado.  
O projeto é desenvolvido com **Next.js (frontend)** e **NestJS (backend monolítico em TypeScript)**, com ênfase em **segurança, escalabilidade, automação e modularidade**.

---

## 🧠 Stack Tecnológica Completa

### ⚙️ Core Frameworks
- **Next.js 15** — Framework React com SSR, SSG e Server Actions  
- **NestJS** — Framework backend modular em TypeScript  
- **TypeScript** — Linguagem principal para front e back  
- **Node.js 20+** — Ambiente de execução  
- **Fastify Adapter (NestJS)** — Servidor HTTP de alta performance  
- **Turborepo** — Orquestração e build inteligente para monorepos  
- **pnpm** — Gerenciador de pacotes eficiente e isolado  

---

## 🎨 Front-end
- **Tailwind CSS** — Estilização utilitária e responsiva  
- **shadcn/ui** — Biblioteca de componentes acessíveis  
- **lucide-react** — Ícones leves e modernos  
- **next/font** — Fontes otimizadas (Inter, Poppins, Montserrat)  
- **Framer Motion** — Animações e transições  
- **React Hook Form** — Controle de formulários  
- **Zod** — Validação tipada de dados  
- **Zustand** — Estado global leve (auth, UI, carrinho)  
- **Next Metadata API** — SEO automatizado  
- **next/image** — Otimização e lazy loading de imagens  
- **React Hot Toast** — Notificações em tempo real  
- **React Query (TanStack Query)** — Cache e sincronização de dados  
- **Next SEO** — Controle avançado de metadados  

---

## 🔐 Autenticação e Sessões
- **NextAuth.js (Auth.js)** — Autenticação via Discord, Google e e-mail/senha  
- **Supabase Auth** — Autenticação alternativa nativa  
- **JWT** — Tokens e sessões seguras  
- **Passport.js (NestJS)** — Estratégias de login backend  
- **bcrypt** — Hash de senhas  
- **next-safe-middleware** — Proteção CSRF e XSS  
- **Helmet** — Cabeçalhos HTTP seguros  
- **Rate-limiter-flexible** — Proteção contra brute-force e DDoS  

---

## 🏪 Loja / E-commerce
- **Supabase (PostgreSQL)** — Banco relacional indexado  
- **MongoDB Atlas** — Banco não-relacional (logs, histórico, estatísticas)  
- **Prisma ORM** — ORM unificado entre bancos SQL e NoSQL  
- **Stripe** — Processamento de pagamentos globais  
- **MercadoPago** — Pagamentos nacionais  
- **Supabase Storage** — Armazenamento de arquivos e imagens  
- **Cloudinary** — CDN e manipulação de imagens  
- **Zustand / Redux Toolkit** — Estado global (carrinho, pedidos)  
- **BullMQ** — Filas assíncronas de eventos e notificações  
- **tRPC** — Comunicação tipada entre frontend e backend  
- **Swagger (NestJS)** — Documentação interativa de APIs  

---

## ⚡ Backend (Core Monolito NestJS)
- **NestJS CLI** — Estrutura modular e scaffolding  
- **AppModule** — Núcleo da aplicação  
- **AuthModule** — Autenticação e tokens JWT  
- **UsersModule** — Perfis e permissões  
- **StoreModule** — Produtos e categorias  
- **OrdersModule** — Pedidos e histórico  
- **PaymentsModule** — Pagamentos e webhooks  
- **LogsModule** — Auditoria e logs de sistema  
- **NotificationsModule** — E-mails e alertas  
- **class-validator / class-transformer** — Validação de DTOs  
- **CORS configurado** — Segurança de origens  
- **Guards e Interceptors NestJS** — Controle de fluxo e segurança  
- **Cache Interceptor** — Cache Redis para rotas  
- **ioredis** — Cliente Redis avançado (pub/sub, cache e filas)  

---

## ⚙️ Microserviços (Performance Layer)
- **Fastify** — APIs leves e de baixa latência
- **Hono** — APIs edge serverless (Cloudflare/Vercel)
- **Redis (Upstash)** — Cache e filas distribuídas
- **tRPC** — Tipagem full-stack entre serviços
- **WebSockets (NestJS Gateway)** — Comunicação em tempo real
- **FastDL Service** — Serviço de download rápido de arquivos para jogos (primeiro microserviço)
  - **Porta**: 3002
  - **Framework**: Fastify + TypeScript
  - **Funcionalidades**: Listagem de arquivos, informações de arquivos, download direto
  - **Endpoints**: `/health`, `/api/files`, `/api/files/:filename`, `/api/download/:filename`
  - **Armazenamento**: Volume Docker `fastdl_downloads` para arquivos de jogos
  - **Testes**: Jest (unitários + E2E), Supertest
  - **Docker**: Containerizado com build otimizado
- **Status Service** — Monitoramento de servidores e status
- **Webhooks Service** — Escuta de eventos externos (Stripe, Discord)
- **Analytics Service** — Métricas e estatísticas de uso

---

## 🧰 Ferramentas de Desenvolvimento
- **ESLint** — Padronização de código  
- **Prettier** — Formatação automática  
- **Husky** — Hooks de commit  
- **lint-staged** — Lint em commits específicos  
- **Commitlint** — Regras de mensagens de commit  
- **Commitizen** — CLI para commits semânticos  
- **Jest** — Testes unitários (front e back)  
- **Supertest** — Testes de rotas backend  
- **Cypress** — Testes E2E integrados  
- **Storybook** — Biblioteca isolada de UI  
- **Vitest** — Testes rápidos de integração  
- **dotenv / env-safe** — Gerenciamento de variáveis de ambiente  
- **TypeDoc** — Documentação automática de tipos  

---

## 🧩 Banco de Dados
- **Supabase (PostgreSQL)** — Banco relacional com RLS (Row Level Security)  
- **MongoDB Atlas** — Banco não-relacional (TLS ativo)  
- **Prisma ORM** — Modelagem e migrações tipadas  
- **Redis (Upstash)** — Cache e filas temporárias  
- **ioredis** — Cliente Node para Redis (pub/sub e cache inteligente)  
- **BullMQ** — Worker e filas assíncronas  
- **RLS Policies** — Segurança granular por usuário  

---

## ☁️ Infraestrutura
- **Docker** — Contêinerização de serviços  
- **Docker Compose** — Orquestração local e de produção  
- **NGINX / Traefik** — Reverse proxy e HTTPS  
- **TLS (Let's Encrypt / Cloudflare)** — Criptografia de tráfego  
- **VPS Hostinger (Ubuntu)** — Hospedagem principal  
- **CI/CD** — Integração e deploy contínuos (GitHub Actions)  
- **Vercel / Railway** — Deploys alternativos serverless  
- **Sentry** — Monitoramento de erros e tracing  
- **Axiom / Logtail** — Centralização de logs e auditoria  
- **Prometheus / Grafana** — Observabilidade e métricas  
- **Trivy** — Scanner de vulnerabilidades em imagens Docker  

---

## 🛡️ Segurança
- **Helmet** — Cabeçalhos HTTP seguros  
- **Rate-limiter-flexible** — Proteção contra brute-force  
- **next-safe-middleware** — CSRF e XSS protection  
- **bcrypt** — Hash seguro de senhas  
- **AES-256** — Criptografia de tokens e dados  
- **OWASP ZAP / Burp Suite** — Pentests automatizados  
- **CORS restrito** — Domínios confiáveis  
- **CSRF Tokens** — Formulários seguros  
- **SRI (Subresource Integrity)** — Integridade de scripts externos  
- **Supabase RLS** — Controle por usuário em tabelas  
- **TLS obrigatório** — Segurança de ponta a ponta  
- **Logs e auditoria** — MongoDB + Sentry + Axiom  
- **LGPD / GDPR** — Conformidade de privacidade  

---

## 🔗 Integrações Externas
- **Discord API** — Login e integração de comunidade  
- **Stripe API** — Pagamentos e Webhooks  
- **MercadoPago API** — Alternativa nacional de checkout  
- **Supabase SDK** — Auth e banco relacional  
- **Upstash Redis SDK** — Cache distribuído  
- **ioredis** — Conexões diretas Redis para pub/sub  
- **Resend / Nodemailer** — E-mails transacionais  
- **PostHog / Umami** — Analytics e comportamento de usuários  
- **Google Tag Manager (GTM)** — Rastreamento e campanhas  
- **Sentry SDK** — Monitoramento de erros e performance  

---

## 🧪 Testes e Qualidade
- **Jest** — Testes unitários backend  
- **Supertest** — Testes de rotas HTTP  
- **Cypress** — Testes ponta a ponta (E2E)  
- **React Testing Library** — Testes de componentes front  
- **Vitest** — Testes rápidos e modulares  
- **ESLint + Prettier** — Qualidade e padronização de código  
- **TypeScript strict mode** — Tipagem rigorosa  
- **CodeQL (GitHub)** — Auditoria estática de vulnerabilidades  

---

## 📦 DevOps e Monitoramento
- **Turborepo** — Orquestração e builds paralelos no monorepo  
- **pnpm Workspaces** — Gerenciamento de múltiplos pacotes  
- **GitHub Actions** — Pipeline de CI/CD  
- **Sentry** — Monitoramento e alertas  
- **Axiom / Logtail** — Logs centralizados  
- **Grafana + Prometheus** — Métricas e observabilidade  
- **Trivy / Snyk / Dependabot** — Segurança de pacotes  
- **PM2** — Gerenciador de processos em produção  
- **Nodemon / ts-node-dev** — Hot reload em desenvolvimento  
- **Uptime Kuma** — Monitoramento de disponibilidade  

---

## ⚖️ Compliance e Políticas
- **LGPD / GDPR** — Privacidade e consentimento de cookies  
- **Anonimização de logs** — Remoção de dados sensíveis  
- **Política de retenção de dados** — Expiração automática  
- **2FA para administradores** — Autenticação dupla  
- **Backups criptografados** — Supabase e MongoDB Atlas  
- **Documentação interna** — SECURITY.md e ARCHITECTURE.md  

---

## 🚀 Visão Futurista (Roadmap)
- **Microserviços isolados (NestJS + Fastify)**  
- **APIs Edge com Hono / Bun**  
- **Streaming em tempo real via WebSockets**  
- **Gamificação (ranks, XP, badges)**  
- **IA de recomendação (produtos e servidores)**  
- **Deploy híbrido entre Vercel + VPS**  
- **Dashboard observável via Grafana + Discord bot status**  

---

## 🧾 Licença
Projeto de uso exclusivo do time **Discordia**.  
Todos os direitos reservados © 2025 — Discordia Network.

---

discordia/
│
├── apps/                         # Aplicações principais
│   ├── frontend/                 # Frontend em Next.js 15
│   │   ├── src/
│   │   │   ├── app/             # Estrutura de rotas Next 15 (App Router)
│   │   │   ├── components/      # Componentes reutilizáveis
│   │   │   ├── features/        # Módulos isolados (auth, loja, perfil etc.)
│   │   │   ├── hooks/           # Hooks customizados
│   │   │   ├── lib/             # Helpers e funções de suporte
│   │   │   ├── styles/          # Tailwind + CSS global
│   │   │   ├── utils/           # Funções utilitárias
│   │   │   ├── types/           # Tipos específicos do front
│   │   │   └── tests/           # Testes unitários e de integração
│   │   ├── public/              # Imagens e assets estáticos
│   │   ├── next.config.mjs
│   │   ├── tailwind.config.ts
│   │   ├── postcss.config.js
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── backend/                  # API principal em NestJS
│   │   ├── src/
│   │   │   ├── app.module.ts
│   │   │   ├── main.ts          # Bootstrap do servidor Nest
│   │   │   ├── common/          # Filtros, interceptors, pipes, guards
│   │   │   ├── config/          # Env, CORS, RateLimit, Helmet, etc.
│   │   │   ├── core/            # Módulos centrais (App, Prisma, Cache)
│   │   │   ├── modules/         # Funcionalidades isoladas
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   ├── store/
│   │   │   │   ├── orders/
│   │   │   │   ├── payments/
│   │   │   │   ├── logs/
│   │   │   │   ├── notifications/
│   │   │   │   └── analytics/
│   │   │   ├── prisma/          # Schemas e migrations
│   │   │   ├── redis/           # Cache e filas (BullMQ + ioredis)
│   │   │   ├── jobs/            # Workers e consumers de filas
│   │   │   ├── websockets/      # Gateways e eventos em tempo real
│   │   │   └── tests/           # Testes unitários e integração (Jest/Supertest)
│   │   ├── Dockerfile
│   │   ├── nest-cli.json
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── microservices/            # Serviços especializados e de performance
│   │   ├── fastdl-service/       # Serviço de download rápido de arquivos para jogos
│   │   ├── status-service/       # API leve para status de servidores
│   │   ├── webhook-service/      # Processa webhooks do Stripe / Discord
│   │   ├── analytics-service/    # Métricas e relatórios
│   │   ├── cache-service/        # Camada de cache independente
│   │   └── package.json
│   │
│   └── tests/                    # Testes integrados e E2E
│       ├── cypress/              # Testes ponta a ponta
│       │   ├── e2e/
│       │   ├── fixtures/
│       │   ├── support/
│       │   └── cypress.config.ts
│       ├── integration/          # Testes Next + NestJS integrados
│       └── load/                 # Testes de carga e stress
│
├── packages/                     # Bibliotecas compartilhadas entre apps
│   ├── ui/                       # Componentes UI compartilhados (botões, modais)
│   ├── utils/                    # Funções e helpers comuns
│   ├── types/                    # Tipos TypeScript globais
│   ├── config/                   # Configurações comuns (lint, prettier, tailwind)
│   └── hooks/                    # Hooks compartilhados (React + Zustand)
│
├── infra/                        # Infraestrutura e DevOps
│   ├── docker/                   # Compose, imagens e rede
│   ├── nginx/                    # Configurações de proxy reverso
│   ├── certs/                    # Certificados SSL/TLS
│   ├── ci-cd/                    # Workflows GitHub Actions
│   ├── monitoring/               # Prometheus, Grafana, Sentry configs
│   ├── scripts/                  # Automação (deploy, backup, auditoria)
│   ├── backups/                  # Dumps automáticos de banco
│   ├── terraform/                # Infraestrutura como código (opcional)
│   └── ansible/                  # Provisionamento de VPS Hostinger (opcional)
│
├── security/                     # Auditorias e configurações de segurança
│   ├── policies/                 # Políticas e regras (LGPD, CORS, RBAC)
│   ├── reports/                  # Logs de segurança e pentests
│   ├── scanners/                 # Scripts Trivy, Snyk e ZAP
│   ├── keys/                     # Chaves (não versionadas, exemplo)
│   └── SECURITY.md               # Documento oficial de segurança
│
├── docs/                         # Documentação e especificações
│   ├── README.md                 # Principal (este)
│   ├── ARCHITECTURE.md           # Arquitetura do sistema
│   ├── API_REFERENCE.md          # Rotas e DTOs
│   ├── CONTRIBUTING.md           # Guia de contribuição
│   ├── ROADMAP.md                # Planejamento e milestones
│   ├── DESIGN_SYSTEM.md          # Padrões visuais e UI
│   └── DATABASE_SCHEMA.md        # Estrutura de dados e relacionamentos
│
├── .github/
│   ├── workflows/                # Pipelines CI/CD
│   └── ISSUE_TEMPLATE.md
│
├── .env.example                  # Variáveis de ambiente base
├── turbo.json                    # Configuração do Turborepo
├── pnpm-workspace.yaml           # Workspaces pnpm
├── package.json                  # Dependências raiz
├── tsconfig.base.json            # Configurações TypeScript compartilhadas
└── README.md

| Domínio                    | Localização           | Função Principal                           |
| -------------------------- | --------------------- | ------------------------------------------ |
| **Frontend (Next.js)**     | `apps/frontend/`      | Interface web, autenticação e loja         |
| **Backend (NestJS)**       | `apps/backend/`       | API monolítica principal                   |
| **Microserviços**          | `apps/microservices/` | APIs auxiliares (status, cache, analytics) |
| **Testes E2E**             | `apps/tests/`         | Cypress + integração                       |
| **Pacotes compartilhados** | `packages/`           | Código comum entre apps                    |
| **Infraestrutura**         | `infra/`              | DevOps, deploy e monitoramento             |
| **Segurança**              | `security/`           | Política e auditoria de segurança          |
| **Documentação**           | `docs/`               | Arquitetura, guias e padrões               |
| **Automação CI/CD**        | `.github/workflows/`  | Deploy e validações automáticas            |

Destaques Técnicos

Monorepo gerenciado por Turborepo e pnpm workspaces

Frontend (Next.js 15) com estrutura App Router

Backend (NestJS) modular com módulos isolados por domínio

Microserviços (Fastify/Hono) para performance e escalabilidade futura

Pacotes reutilizáveis (packages/ui, packages/types, packages/utils)

Infraestrutura DevOps completa (Docker, CI/CD, TLS, monitoramento)

Testes E2E e unitários bem segmentados

Pasta security/ dedicada a compliance, logs e scanners

Essa estrutura é escalável, limpa e pronta para produção, permitindo:

Deploy independente de frontend/backend

Builds otimizados com Turborepo

Cache e tipagem compartilhada com pnpm workspaces

Controle total de segurança e DevOps

## 👨‍💻 Autor
**Gael Saek**  
Desenvolvedor Full Stack — Arquitetura, Segurança e Automação  
💬 Discord: *@GaelSaek*  
📧 E-mail: *contact@discordia.com*


---

## 🧠 Escopo Estruturado — Projeto Discordia

### 🏷️ Identificação
- **Nome do Projeto**: Discordia  
- **Descrição**: Plataforma moderna para gamers que une comunidade, loja e servidores em um único ecossistema digital.  
- **Stack principal**: Next.js (frontend) + NestJS (backend) + TypeScript (fullstack)  
- **Arquitetura**: Monorepo com Turborepo + pnpm  
- **Infraestrutura**: VPS Hostinger com Docker, Redis, Supabase e MongoDB Atlas  
- **Objetivo**: Escalabilidade, modularidade, segurança e integração contínua  

### 🧩 Estrutura de Alto Nível
```
discordia/
├── apps/
│   ├── frontend/       → Interface web (Next.js 15)
│   ├── backend/        → API principal (NestJS)
│   ├── microservices/  → Serviços auxiliares (status, cache, webhooks)
│   └── tests/          → Testes integrados e E2E
├── packages/           → Código compartilhado (UI, utils, types)
├── infra/              → DevOps, automação e infraestrutura
├── security/           → Políticas e scanners de segurança
├── docs/               → Documentação técnica e padrões
└── .github/            → Pipelines CI/CD
```

### 🧠 Organização por Domínio

| Domínio                 | Localização           | Função Principal                    |
| ----------------------- | --------------------- | ----------------------------------- |
| Frontend                | `apps/frontend/`      | UI web, autenticação e loja         |
| Backend                 | `apps/backend/`       | API monolítica principal            |
| Microserviços           | `apps/microservices/` | APIs auxiliares de performance      |
| Testes                  | `apps/tests/`         | Cypress, Jest e Supertest           |
| Pacotes compartilhados  | `packages/`           | UI, tipos e utilitários comuns      |
| Infraestrutura          | `infra/`              | Docker, proxy, monitoramento        |
| Segurança               | `security/`           | Políticas, logs e scanners OWASP    |
| Documentação            | `docs/`               | Arquitetura, design system, APIs    |
| Automação CI/CD         | `.github/workflows/`  | Deploy, build e validações          |

### ⚙️ Core Tecnológico
- **Next.js 15** — SSR, SSG e App Router  
- **NestJS 11+** — Backend modular com Fastify  
- **TypeScript** — Tipagem fullstack  
- **Node.js 20+** — Runtime  
- **Turborepo + pnpm** — Orquestração de workspaces  

### 🎨 Frontend (`apps/frontend/`)
- Tailwind CSS, shadcn/ui, lucide-react  
- Framer Motion  
- React Hook Form + Zod  
- Zustand (estado global)  
- React Query (sincronização/cache)  
- NextAuth.js (Discord/Google/email)  
- Next Metadata API + Next SEO  
- React Hot Toast  
- next-safe-middleware  
- Integração com backend via tRPC/REST  

### ⚡ Backend Monólito (`apps/backend/`)
- NestJS + Fastify, Prisma ORM  
- Redis (Upstash) + ioredis  
- BullMQ (filas assíncronas)  
- Supabase (PostgreSQL) e MongoDB Atlas (logs/histórico)  
- Swagger (API Docs)  
- Passport.js + JWT + Guards  
- Helmet + rate-limiter-flexible  
- class-validator + Zod  

**Módulos planejados**:
- AuthModule, UsersModule, StoreModule, OrdersModule, PaymentsModule  
- LogsModule, NotificationsModule, AnalyticsModule  

**Infra interna**:
- `common/` (pipes, guards, interceptors), `config/` (env, Helmet, CORS, RateLimit)  
- `core/` (PrismaService, CacheService, QueueService), `redis/`, `jobs/` (BullMQ)  
- `websockets/` (gateway), `tests/` (Jest + Supertest)  

### 🧩 Microserviços (`apps/microservices/`)
- Objetivo: tarefas assíncronas e serviços de performance  
- Implementação: Fastify ou Hono (edge-ready)  
- Serviços: `fastdl-service`, `status-service`, `webhook-service`, `analytics-service`, `cache-service`

### 🧰 Pacotes Compartilhados (`packages/`)
- `ui/` — Componentes reutilizáveis  
- `types/` — Tipos globais  
- `utils/` — Helpers e libs  
- `config/` — Lint, prettier, tailwind  
- `hooks/` — React + Zustand  

### ☁️ Infraestrutura (`infra/`)
- Docker / Docker Compose  
- NGINX / Traefik (proxy + HTTPS)  
- `certs/` (TLS), `monitoring/` (Prometheus, Grafana, Sentry)  
- `ci-cd/` (GitHub Actions), Terraform/Ansible (provisionamento), `scripts/` (backups/auditoria)  
- Ambiente: VPS Ubuntu (Hostinger), TLS (Let’s Encrypt/Cloudflare), Redis + Supabase + MongoDB externos, PM2  

### 🛡️ Segurança
- Helmet (CSP, HSTS, X-Frame-Options)  
- next-safe-middleware (CSRF, XSS)  
- bcrypt, AES-256  
- rate-limiter-flexible  
- Supabase RLS, Redis TTL  
- OWASP ZAP + Burp Suite  
- SRI, logs e auditoria (Sentry + MongoDB + Axiom)  
- LGPD/GDPR e anonimização de logs  

### 🧪 Testes e Qualidade (`apps/tests/`)
- Jest, Supertest, Cypress, React Testing Library, Vitest  
- ESLint + Prettier, TypeScript strict  
- CodeQL / Snyk  

### 📊 Monitoramento e DevOps
- Sentry, Axiom/Logtail  
- Prometheus / Grafana, Uptime Kuma  
- Trivy, Dependabot / Snyk  
- GitHub Actions (CI/CD)  
- Turborepo + pnpm (builds paralelos)  

### ⚖️ Compliance e Governança
- LGPD / GDPR  
- Anonimização e retenção de logs  
- 2FA para administradores  
- Backups criptografados (Supabase + MongoDB)  
- SECURITY.md e testes OWASP Top 10 regulares  

### 🚀 Roadmap (Próximas Etapas)
1. Inicializar monorepo (Turborepo + pnpm workspaces)  
2. Criar base do backend NestJS (Auth, Users, Store)  
3. Configurar Next.js frontend (Tailwind + NextAuth)  
4. Integrar Prisma + Supabase + MongoDB  
5. Implementar Redis (ioredis) e BullMQ  
6. Adicionar Cypress para testes E2E  
7. Configurar Docker Compose e pipelines CI/CD  
8. Deploy inicial na VPS Hostinger  
9. Habilitar monitoramento (Sentry) e scanner (Trivy)  
10. Criar microserviços (status, cache, analytics)  

### ✅ Resultado Esperado
- Monorepo com Turborepo + pnpm  
- Frontend Next.js 15 escalável e performático  
- Backend NestJS modular com Redis, Prisma, Supabase e MongoDB  
- Segurança completa (CSRF, JWT, RLS, criptografia)  
- DevOps automatizado e observável (CI/CD, Sentry, Grafana, TLS)  
- Testes unitários, integração e E2E  
- Base pronta para microserviços e APIs Edge futuras  
