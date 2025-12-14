import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as crypto from 'crypto';

declare module 'express' {
  interface Request {
    csrfToken?: string;
  }
}

@Injectable()
export class CsrfMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Skip CSRF for safe methods
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
      return next();
    }

    // Skip CSRF for API routes that use JWT authentication
    if (req.path.startsWith('/api/') || req.path.startsWith('/auth/')) {
      return next();
    }

    // For state-changing operations, require CSRF token
    const csrfToken = req.headers['x-csrf-token'] as string;
    const sessionToken = (req as any).session?.csrfToken;

    if (!csrfToken || !sessionToken || csrfToken !== sessionToken) {
      return res.status(403).json({ error: 'Invalid CSRF token' });
    }

    next();
  }

  /**
   * Generate a new CSRF token
   */
  static generateCsrfToken(): string {
    return crypto.randomBytes(32).toString('hex');
  }
}
