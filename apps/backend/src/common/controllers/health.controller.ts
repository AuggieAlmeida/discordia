import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../core/prisma.service';
import { RedisService } from '../../redis/redis.service';

/**
 * Health Check Controller
 *
 * ✅ Verifica a saúde da aplicação
 * - Status do NestJS
 * - Conexão com PostgreSQL
 * - Conexão com Redis
 *
 * Endpoint: GET /health
 */
@Controller('health')
export class HealthController {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly redisService: RedisService
  ) {}

  /**
   * Health check básico
   * GET /health
   */
  @Get()
  async check() {
    const checks = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      services: {
        database: await this.checkDatabase(),
        redis: await this.checkRedis(),
      },
    };

    const allHealthy = checks.services.database.status === 'ok' && 
                       checks.services.redis.status === 'ok';

    return {
      ...checks,
      status: allHealthy ? 'healthy' : 'degraded',
    };
  }

  /**
   * Verificar conexão com PostgreSQL
   */
  private async checkDatabase() {
    try {
      if (!this.prismaService.isConnectionActive()) {
        return {
          status: 'error',
          message: 'Database connection is not active',
        };
      }

      // Fazer uma query simples para verificar
      await (this.prismaService as any).$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        message: 'Database connected',
      };
    } catch (error) {
      return {
        status: 'error',
        message: `Database check failed: ${(error as any).message}`,
      };
    }
  }

  /**
   * Verificar conexão com Redis
   */
  private async checkRedis() {
    try {
      const response = await this.redisService.ping();
      return {
        status: response === 'PONG' ? 'ok' : 'error',
        message: `Redis response: ${response}`,
      };
    } catch (error) {
      return {
        status: 'error',
        message: `Redis check failed: ${(error as any).message}`,
      };
    }
  }

  /**
   * Verificar apenas database
   * GET /health/db
   */
  @Get('db')
  async checkDb() {
    return {
      service: 'database',
      ...await this.checkDatabase(),
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Verificar apenas Redis
   * GET /health/redis
   */
  @Get('redis')
  async checkRedisHealth() {
    return {
      service: 'redis',
      ...await this.checkRedis(),
      timestamp: new Date().toISOString(),
    };
  }
}
