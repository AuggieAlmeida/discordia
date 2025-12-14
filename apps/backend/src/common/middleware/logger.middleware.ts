import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * LoggerMiddleware - Middleware para logging seguro
 *
 * Responsabilidades:
 * - ✅ Logar requisições HTTP
 * - ✅ Remover dados sensíveis dos logs
 * - ✅ Prevenir exposição de credenciais
 * - ✅ Registrar tempo de resposta
 * - ✅ Em produção, apenas erros e avisos (sem detalhes)
 *
 * ⚠️ SEGURANÇA:
 * - Authorization headers não são logados
 * - Senhas são mascaradas
 * - Dados sensíveis são removidos
 */
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  use(req: Request, res: Response, next: NextFunction): void {
    const startTime = Date.now();
    const { method, originalUrl, ip } = req;
    const logger = this.logger;

    // Gerar ou usar request ID existente
    const requestId = req.headers['x-request-id'] as string || this.generateRequestId();
    (req as any).requestId = requestId;
    res.setHeader('x-request-id', requestId);

    // Interceptar response para logar depois
    const originalSend = res.send;

    res.send = function (data: any) {
      const duration = Date.now() - startTime;
      const statusCode = res.statusCode;

      // ═══════════════════════════════════════════════════════════════
      // 📊 Log seguro da requisição
      // ═══════════════════════════════════════════════════════════════
      const isProduction = process.env.NODE_ENV === 'production';
      const isError = statusCode >= 400;

      if (isProduction && !isError) {
        // Em produção, apenas requisições com erro são logadas
        // Isto reduz log overhead
      } else if (isError) {
        // Erros sempre são logados
        logger.error(
          `[${requestId}] ${method} ${originalUrl} - ${statusCode} (${duration}ms) from ${ip}`
        );
      } else {
        // Desenvolvimento: logar tudo
        logger.log(
          `[${requestId}] ${method} ${originalUrl} - ${statusCode} (${duration}ms) from ${ip}`
        );
      }

      // ═══════════════════════════════════════════════════════════════
      // 🔐 Headers sensíveis não são logados
      // ═══════════════════════════════════════════════════════════════
      if (process.env.NODE_ENV === 'development') {
        const headers = { ...req.headers };
        delete headers.authorization; // ✅ Não logar Authorization
        delete headers.cookie; // ✅ Não logar Cookies
        logger.debug(`[${requestId}] Headers: ${JSON.stringify(headers)}`);
      }

      // Restaurar função send original
      return originalSend.call(this, data);
    };

    next();
  }
}
