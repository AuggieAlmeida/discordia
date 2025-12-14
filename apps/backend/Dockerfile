# Backend - NestJS (Dev and Prod multi-stage)
FROM node:20-alpine AS base
WORKDIR /app

# Leverage pnpm
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate

# Install only backend deps
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/backend/package.json apps/backend/package.json
RUN pnpm install --filter @discordia/backend... --prefer-offline

# Copy sources
COPY apps/backend ./apps/backend

# Dev stage
FROM base AS dev
WORKDIR /app/apps/backend
ENV NODE_ENV=development
EXPOSE 3001
CMD ["pnpm", "run", "start:dev"]

# Build stage
FROM base AS build
WORKDIR /app
RUN pnpm --filter @discordia/backend... build

# Prod runtime
FROM node:20-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production

# Install only production deps
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/backend/package.json apps/backend/package.json
RUN pnpm install --filter @discordia/backend... --prod --no-optional --prefer-offline

# Copy build output
COPY --from=build /app/apps/backend/dist ./apps/backend/dist

EXPOSE 3001
CMD ["node", "apps/backend/dist/main.js"]
