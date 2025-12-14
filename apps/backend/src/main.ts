import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { PrismaService } from './core/prisma.service';
import { SecureValidationPipe } from './common/pipes/validation.pipe';
import { CsrfMiddleware } from './common/middleware/csrf.middleware';

const logger = new Logger('Bootstrap');

/**
 * Obter origens CORS seguras baseado no ambiente
 * ⚠️ Em produção, apenas domínios verificados são permitidos
 */
function getSecureCorsOrigins(
  configService: ConfigService,
  env: string
): Array<string | RegExp> {
  if (env === 'production') {
    // Em produção: apenas domínios específicos
    const allowedDomains = (configService.get('CORS_ORIGINS') || '')
      .split(',')
      .filter((d: string) => d.trim())
      .map((d: string) => d.trim());
    return allowedDomains as Array<string | RegExp>;
  }

  // Em desenvolvimento: localhost com qualquer porta
  const origins: Array<string | RegExp> = [
    'http://localhost:3000',
    'http://localhost:3001',
    /^http:\/\/localhost:\d+$/,
  ];
  return origins;
}

async function bootstrap() {
  try {
    const app = await NestFactory.create<NestFastifyApplication>(
      AppModule,
      new FastifyAdapter({
        logger: false, // ⚠️ Desabilitar logger do Fastify em produção
        trustProxy: true, // ✅ Confiar em proxy reverso (NGINX)
      })
    );

    const configService = app.get(ConfigService);
    const prismaService = app.get(PrismaService);
    const env = configService.get('NODE_ENV');
    const port = configService.get('PORT', 3001);

    // ═══════════════════════════════════════════════════════════════
    // 🔐 SEGURANÇA: Helmet - Headers HTTP de segurança
    // ═══════════════════════════════════════════════════════════════
    app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
      }
    }));

    // ═══════════════════════════════════════════════════════════════
    // 🔐 SEGURANÇA: Global Validation Pipe
    // ═══════════════════════════════════════════════════════════════
    app.useGlobalPipes(new SecureValidationPipe());

    // ═══════════════════════════════════════════════════════════════
    // 🔐 SEGURANÇA: CSRF Protection Middleware
    // ═══════════════════════════════════════════════════════════════
    app.use(new CsrfMiddleware().use);

    const allowedOrigins = getSecureCorsOrigins(configService, env);

    app.enableCors({
      origin: allowedOrigins,
      credentials: true,
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      maxAge: 3600, // Cache preflight por 1 hora
      preflightContinue: false,
    });

    // ═══════════════════════════════════════════════════════════════
    // 🔐 Graceful Shutdown
    // ═══════════════════════════════════════════════════════════════
    const gracefulShutdown = async (signal: string) => {
      logger.warn(`⚠️ ${signal} recebido. Encerrando gracefully...`);

      // Parar de aceitar novas requisições
      await app.close();

      // Desconectar banco de dados
      try {
        await (prismaService as any).$disconnect();
        logger.log('✅ Desconexão Prisma bem-sucedida');
      } catch (err) {
        logger.error('❌ Erro ao desconectar Prisma:', err);
      }

      logger.log('🛑 Backend encerrado com sucesso');
      process.exit(0);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // ═══════════════════════════════════════════════════════════════
    // 🚀 Iniciar servidor
    // ═══════════════════════════════════════════════════════════════
    await app.listen(port, '0.0.0.0');

    logger.log(`═══════════════════════════════════════════════════════`);
    logger.log(`🚀 Backend Discordia iniciado com sucesso`);
    logger.log(`📍 Endereço: http://0.0.0.0:${port}`);
    logger.log(`🌍 Ambiente: ${env.toUpperCase()}`);
    logger.log(`═══════════════════════════════════════════════════════`);

    // ⚠️ NÃO logar variáveis sensíveis em produção
    if (env === 'development') {
      logger.debug('🔧 Modo desenvolvimento - logs detalhados ativados');
    }
  } catch (err) {
    logger.error('❌ Falha ao inicializar aplicação:', err);
    process.exit(1);
  }
}

bootstrap();



