#!/bin/zsh

# 🚀 Script para rodar Backend (NestJS) com variáveis de ambiente carregadas

cd "$(dirname "$0")/apps/backend" || exit 1

# Carregar .env.local da raiz do projeto
export $(cat ../../.env.local | xargs)

echo "🚀 Iniciando Backend (NestJS)"
echo "🔌 PostgreSQL: $DATABASE_URL"
echo "💾 Redis: $REDIS_URL"
echo "🌐 Port: $PORT"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

pnpm run dev
