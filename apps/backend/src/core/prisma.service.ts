import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * PrismaService - Gerenciador centralizado da conexão com PostgreSQL
 *
 * Responsabilidades:
 * - ✅ Conectar ao banco de dados na inicialização do módulo
 * - ✅ Desconectar gracefully no encerramento
 * - ✅ Logging seguro (sem expor credenciais)
 * - ✅ Cache de instância única (Singleton)
 *
 * ⚠️ SEGURANÇA:
 * - Nunca expor instância diretamente em públicos
 * - DATABASE_URL é mantida apenas em .env
 * - Logs em produção não contêm dados sensíveis
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger('PrismaService');
  private isConnected = false;

  /**
   * Conectar ao banco de dados quando o módulo é inicializado
   */
  async onModuleInit() {
    try {
      await (this as any).$connect();
      this.isConnected = true;
      this.logger.log('✅ Conexão com PostgreSQL estabelecida');

      // ⚠️ Log seguro: não expor detalhes da conexão em produção
      if (process.env.NODE_ENV === 'development') {
        this.logger.debug('🔌 Prisma Cliente inicializado');
      }
    } catch (error) {
      this.logger.error(
        '❌ Falha ao conectar ao PostgreSQL: ' + this.getSafeErrorMessage(error)
      );
      throw new Error(
        'Falha ao conectar ao banco de dados. Verifique DATABASE_URL e credenciais.'
      );
    }
  }

  /**
   * Desconectar gracefully do banco de dados
   */
  async onModuleDestroy() {
    try {
      if (this.isConnected) {
        await (this as any).$disconnect();
        this.isConnected = false;
        this.logger.log('✅ Desconexão PostgreSQL bem-sucedida');
      }
    } catch (error) {
      this.logger.error(
        '⚠️ Erro ao desconectar do PostgreSQL: ' + this.getSafeErrorMessage(error)
      );
      // Não relançar erro para não bloquear shutdown
    }
  }

  /**
   * Verificar se está conectado ao banco
   */
  isConnectionActive(): boolean {
    return this.isConnected;
  }

  /**
   * Extrair mensagem de erro de forma segura (sem expor dados sensíveis)
   *
   * ⚠️ SEGURANÇA: Remove informações que possam expor credenciais
   */
  private getSafeErrorMessage(error: any): string {
    if (!error) return 'Erro desconhecido';

    const message = error.message || String(error);

    // Remover DATABASE_URL e outras credenciais da mensagem
    const sanitized = message
      .replace(/postgresql:\/\/[^@]+@[^\/]+/g, 'postgresql://[REDACTED]')
      .replace(/password[=:][^,\s]+/gi, 'password=[REDACTED]')
      .replace(/secret[=:][^,\s]+/gi, 'secret=[REDACTED]');

    return sanitized;
  }
}
