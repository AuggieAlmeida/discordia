import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Script de Seed - Popula banco de dados com dados iniciais
 *
 * ⚠️ SEGURANÇA:
 * - Senhas são hasheadas com bcrypt
 * - Dados sensíveis não são logados
 * - Apenas executar em desenvolvimento ou staging (nunca em produção!)
 *
 * Uso:
 *   DATABASE_URL="..." pnpm run prisma:seed
 */
async function main() {
  const env = process.env.NODE_ENV || 'development';

  // ⚠️ Proteção: não executar seed em produção
  if (env === 'production') {
    console.error(
      '❌ ERRO: Seed não deve ser executado em PRODUÇÃO!'
    );
    console.error('   Isso poderia limpar dados reais.');
    process.exit(1);
  }

  console.log('🌱 Iniciando seed do banco de dados...');
  console.log(`📍 Ambiente: ${env}`);

  try {
    // ═══════════════════════════════════════════════════════════════
    // 1️⃣ Limpar dados existentes (apenas em dev/staging)
    // ═══════════════════════════════════════════════════════════════
    console.log('🗑️  Limpando dados existentes...');
    await prisma.session.deleteMany({});
    await prisma.user.deleteMany({});
    console.log('✅ Dados antigos removidos');

    // ═══════════════════════════════════════════════════════════════
    // 2️⃣ Criar usuários de teste (com senhas hasheadas)
    // ═══════════════════════════════════════════════════════════════
    console.log('👤 Criando usuários de teste...');

    const hashedPassword = await bcrypt.hash('password123', 10);

    const testUsers = await Promise.all([
      prisma.user.create({
        data: {
          email: 'admin@discordia.local',
          username: 'admin',
          password: hashedPassword,
          avatar: 'https://ui-avatars.com/api/?name=Admin',
          bio: 'Administrador do sistema',
        },
      }),
      prisma.user.create({
        data: {
          email: 'user@discordia.local',
          username: 'testuser',
          password: hashedPassword,
          avatar: 'https://ui-avatars.com/api/?name=TestUser',
          bio: 'Usuário de teste',
        },
      }),
    ]);

    console.log(`✅ ${testUsers.length} usuários criados`);

    // ═══════════════════════════════════════════════════════════════
    // 3️⃣ Log de sucesso (sem dados sensíveis)
    // ═══════════════════════════════════════════════════════════════
    console.log('');
    console.log('═══════════════════════════════════════════════════');
    console.log('✅ Seed do banco concluída com sucesso!');
    console.log('═══════════════════════════════════════════════════');
    console.log('');
    console.log('📊 Resumo:');
    console.log(`  • Usuários criados: ${testUsers.length}`);
    console.log('');
    console.log('🔑 Credenciais de teste (APENAS para desenvolvimento):');
    console.log('  • Email: admin@discordia.local | Senha: password123');
    console.log('  • Email: user@discordia.local  | Senha: password123');
    console.log('');
    console.log('⚠️  AVISO: Altere essas credenciais antes de colocar em produção!');
    console.log('');
  } catch (error) {
    console.error('❌ Erro durante seed:', error);
    throw error;
  } finally {
    // ═══════════════════════════════════════════════════════════════
    // 4️⃣ Desconectar sempre
    // ═══════════════════════════════════════════════════════════════
    await prisma.$disconnect();
  }
}

// Executar seed
main()
  .then(() => {
    console.log('🎉 Processo finalizado com sucesso');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Erro crítico:', error.message);
    process.exit(1);
  });
