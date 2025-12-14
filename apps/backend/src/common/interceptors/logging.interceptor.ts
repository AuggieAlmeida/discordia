import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP-Interceptor');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<any>();
    const response = context.switchToHttp().getResponse<any>();
    const { method, url } = request;
    const userAgent = request.headers['user-agent'] || '';
    const userId = (request as any).user?.id || 'anonymous';
    const requestId = request.headers['x-request-id'] || 'unknown';

    const now = Date.now();

    this.logger.log(
      `[${requestId}] ${method} ${url} - User: ${userId} - Start`
    );

    return next.handle().pipe(
      tap({
        next: (data) => {
          const duration = Date.now() - now;
          const statusCode = response.statusCode;

          // Log successful operations
          if (statusCode < 400) {
            this.logger.log(
              `[${requestId}] ${method} ${url} - ${statusCode} - ${duration}ms - User: ${userId}`
            );

            // Log operation details in debug mode
            if (process.env.NODE_ENV === 'development') {
              this.logger.debug(
                `[${requestId}] Response data type: ${typeof data}, size: ${
                  JSON.stringify(data).length
                } bytes`
              );
            }
          } else {
            // Log errors with more detail
            this.logger.warn(
              `[${requestId}] ${method} ${url} - ${statusCode} - ${duration}ms - User: ${userId} - Error response`
            );
          }
        },
        error: (error) => {
          const duration = Date.now() - now;
          const statusCode = error.status || 500;

          this.logger.error(
            `[${requestId}] ${method} ${url} - ${statusCode} - ${duration}ms - User: ${userId} - Error: ${error.message}`,
            error.stack
          );
        },
      })
    );
  }
}
