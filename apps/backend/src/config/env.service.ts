import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * EnvService - Gerenciador centralizado de variáveis de ambiente
 * ⚠️ NUNCA expor este serviço publicamente ou em logs
 *
 * Implementa validação e sanitização de variáveis sensíveis.
 * Em produção, variáveis não são logadas ou expostas.
 */
@Injectable()
export class EnvService {
  // Cache de variáveis para evitar múltiplas requisições
  private readonly cache = new Map<string, any>();
  private readonly sensitiveKeys = [
    'JWT_SECRET',
    'NEXTAUTH_SECRET',
    'DATABASE_URL',
    'REDIS_URL',
    'DISCORD_CLIENT_SECRET',
    'STRIPE_SECRET_KEY',
    'STRIPE_WEBHOOK_SECRET',
    'ADMIN_PASSWORD',
  ];

  constructor(private configService: ConfigService) {
    this.validateRequiredEnvs();
  }

  /**
   * Validar variáveis de ambiente obrigatórias
   * Falha rápido se algo crítico estiver faltando
   */
  private validateRequiredEnvs(): void {
    const required = ['DATABASE_URL', 'JWT_SECRET', 'NEXTAUTH_SECRET', 'NODE_ENV'];

    const missing = required.filter((key) => !this.configService.get(key));

    if (missing.length > 0) {
      throw new Error(
        `❌ Variáveis de ambiente obrigatórias faltando: ${missing.join(', ')}`
      );
    }
  }

  /**
   * Obter variável de ambiente com cache
   * @param key - Nome da variável
   * @param defaultValue - Valor padrão (opcional)
   * @returns Valor da variável ou valor padrão
   */
  get<T = string>(key: string, defaultValue?: T): T | undefined {
    // Verificar cache
    if (this.cache.has(key)) {
      return this.cache.get(key) as T;
    }

    const value = this.configService.get<T>(key) ?? (defaultValue as T);

    if (value !== undefined) {
      this.cache.set(key, value);
    }

    return value;
  }

  /**
   * Obter variável como número
   * @param key - Nome da variável
   * @param defaultValue - Valor padrão
   */
  getNumber(key: string, defaultValue = 0): number {
    const value = this.get<string>(key);
    if (!value) return defaultValue;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? defaultValue : parsed;
  }

  /**
   * Obter variável como string
   * @param key - Nome da variável
   */
  getString(key: string): string {
    const value = this.get<string>(key);
    if (!value) {
      throw new Error(`❌ Variável de ambiente '${key}' não encontrada`);
    }
    return value;
  }

  /**
   * Obter variável como booleano
   * @param key - Nome da variável
   */
  getBoolean(key: string): boolean {
    const value = this.get<string>(key, 'false');
    return value === 'true' || value === '1' || value === 'yes';
  }

  /**
   * Verificar se está em produção
   */
  isProduction(): boolean {
    return this.get('NODE_ENV') === 'production';
  }

  /**
   * Verificar se está em desenvolvimento
   */
  isDevelopment(): boolean {
    return this.get('NODE_ENV') === 'development';
  }

  /**
   * Verificar se está em testing
   */
  isTesting(): boolean {
    return this.get('NODE_ENV') === 'testing';
  }

  /**
   * Obter variável sensível (mascarada em logs)
   * ⚠️ Use apenas quando necessário expor parcialmente (ex: para debug seguro)
   */
  getSensitive(key: string): string {
    if (!this.sensitiveKeys.includes(key)) {
      console.warn(`⚠️ Aviso: '${key}' marcada como sensível mas não está na lista`);
    }

    const value = this.get<string>(key);
    if (!value) {
      throw new Error(`❌ Variável sensível '${key}' não encontrada`);
    }

    // Retornar com máscara: apenas últimos 4 caracteres
    const masked = '*'.repeat(Math.max(0, value.length - 4)) + value.slice(-4);
    return masked;
  }

  /**
   * Limpar cache (útil para testes)
   */
  clearCache(): void {
    this.cache.clear();
  }

  /**
   * Verificar se uma variável é sensível
   */
  isSensitiveKey(key: string): boolean {
    return this.sensitiveKeys.includes(key);
  }
}

