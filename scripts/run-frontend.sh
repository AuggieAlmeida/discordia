#!/bin/zsh

# 🌐 Script para rodar Frontend (Next.js) com variáveis de ambiente carregadas

cd "$(dirname "$0")/apps/frontend" || exit 1

# Carregar .env.local da raiz do projeto
export $(cat ../../.env.local | xargs)

echo "🌐 Iniciando Frontend (Next.js)"
echo "🔗 Backend URL: $NEXT_PUBLIC_BACKEND_URL"
echo "🔐 NextAuth URL: $NEXTAUTH_URL"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

pnpm run dev
