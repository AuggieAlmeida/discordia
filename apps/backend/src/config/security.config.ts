import { Injectable } from '@nestjs/common';

/**
 * SecurityConfig - Configurações de segurança centralizadas
 *
 * Define padrões de segurança para:
 * - Proteção de dados sensíveis
 * - Rate limiting
 * - CORS
 * - Validação de entrada
 * - Headers HTTP seguro
 */
@Injectable()
export class SecurityConfig {
  /**
   * Headers de segurança HTTP recomendados
   * ✅ Previne: XSS, Clickjacking, MIME-type sniffing, etc.
   */
  static readonly SECURITY_HEADERS = {
    'X-Content-Type-Options': 'nosniff', // ✅ Previne MIME-type sniffing
    'X-Frame-Options': 'DENY', // ✅ Previne clickjacking
    'X-XSS-Protection': '1; mode=block', // ✅ Proteção XSS
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains', // ✅ Força HTTPS
    'Content-Security-Policy':
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'",
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
  };

  /**
   * Configurações de Rate Limiting
   * ✅ Protege contra força bruta e DDoS
   */
  static readonly RATE_LIMIT = {
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100, // 100 requisições por janela
    standardHeaders: true, // Retorna limite via headers
    legacyHeaders: false, // Desabilita X-RateLimit-* headers
    message: 'Muitas requisições, tente novamente mais tarde',
    skip: (req: any) => req.path === '/health', // Não limitar health checks
  };

  /**
   * Configurações de Rate Limiting por rota
   */
  static readonly RATE_LIMIT_AUTH = {
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5, // Apenas 5 tentativas de login por IP
    message: 'Muitas tentativas de login. Tente novamente em 15 minutos',
  };

  /**
   * Credenciais que nunca devem ser logadas
   */
  static readonly SENSITIVE_KEYS = [
    'JWT_SECRET',
    'NEXTAUTH_SECRET',
    'DATABASE_URL',
    'REDIS_URL',
    'DISCORD_CLIENT_SECRET',
    'STRIPE_SECRET_KEY',
    'STRIPE_WEBHOOK_SECRET',
    'PASSWORD',
    'ADMIN_PASSWORD',
    'API_KEY',
    'SECRET',
  ];

  /**
   * Padrões regex para detectar dados sensíveis em logs
   */
  static readonly SENSITIVE_PATTERNS = [
    /postgresql:\/\/[^@]+@[^\/]+/gi, // PostgreSQL connection strings
    /password[=:][^\s,]+/gi, // Passwords
    /secret[=:][^\s,]+/gi, // Secrets
    /bearer\s+[^\s]+/gi, // JWT tokens
    /api[_-]?key[=:][^\s,]+/gi, // API keys
  ];

  /**
   * Sanitizar logs removendo dados sensíveis
   *
   * @param message - Mensagem de log
   * @returns Mensagem sanitizada
   */
  static sanitizeLogMessage(message: string): string {
    let sanitized = message;

    this.SENSITIVE_PATTERNS.forEach((pattern) => {
      sanitized = sanitized.replace(pattern, '[REDACTED]');
    });

    return sanitized;
  }

  /**
   * Sanitizar objeto removendo campos sensíveis
   *
   * @param obj - Objeto a sanitizar
   * @returns Objeto sanitizado
   */
  static sanitizeObject(obj: any): any {
    if (!obj || typeof obj !== 'object') {
      return obj;
    }

    const sanitized = Array.isArray(obj) ? [...obj] : { ...obj };

    for (const key in sanitized) {
      const lowerKey = key.toLowerCase();
      const isSensitive = this.SENSITIVE_KEYS.some((k) =>
        lowerKey.includes(k.toLowerCase())
      );

      if (isSensitive) {
        sanitized[key] = '[REDACTED]';
      } else if (typeof sanitized[key] === 'object') {
        sanitized[key] = this.sanitizeObject(sanitized[key]);
      }
    }

    return sanitized;
  }

  /**
   * Validar entrada contra XSS
   *
   * @param input - Entrada do usuário
   * @returns true se segura, false caso contrário
   */
  static isXssSafe(input: string): boolean {
    // Padrões comuns de XSS
    const xssPatterns = [
      /<script[^>]*>[\s\S]*?<\/script>/gi,
      /on\w+\s*=/gi,
      /javascript:/gi,
      /eval\(/gi,
      /expression\(/gi,
    ];

    return !xssPatterns.some((pattern) => pattern.test(input));
  }
}
