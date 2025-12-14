# Frontend - Next.js (Dev and Prod)
FROM node:20-alpine AS base
WORKDIR /app

# Enable pnpm
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate

# Install deps scoped to frontend
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/frontend/package.json apps/frontend/package.json
RUN pnpm install --filter @discordia/frontend... --prefer-offline

# Copy jest config
COPY apps/frontend/jest.config.js apps/frontend/jest.setup.js apps/frontend/

# Copy sources
COPY apps/frontend ./apps/frontend

# Dev stage
FROM base AS dev
WORKDIR /app/apps/frontend
ENV NODE_ENV=development
EXPOSE 3000
CMD ["pnpm", "run", "dev", "-H", "0.0.0.0"]

# Build stage
FROM base AS build
WORKDIR /app
RUN pnpm --filter @discordia/frontend... build

# Production image
FROM node:20-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production

RUN corepack enable && corepack prepare pnpm@9.12.0 --activate
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/frontend/package.json apps/frontend/package.json
RUN pnpm install --filter @discordia/frontend... --prod --no-optional --prefer-offline

# Copy .next
COPY --from=build /app/apps/frontend/.next ./apps/frontend/.next
COPY apps/frontend/public ./apps/frontend/public

ENV PORT=3000
EXPOSE 3000
CMD ["pnpm", "--dir", "apps/frontend", "start", "-p", "3000"]
