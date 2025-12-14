import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { SecurityConfig } from '../../config/security.config';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('GlobalExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<any>();
    const request = ctx.getRequest<any>();
    const requestId = request.headers['x-request-id'] || 'unknown';

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error = 'Internal Server Error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const responseObj = exceptionResponse as any;
        message = responseObj.message || message;
        error = responseObj.error || error;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
      error = exception.name;
    }

    // Sanitize error message to prevent information leakage
    const sanitizedMessage = SecurityConfig.sanitizeLogMessage(message);

    // Log the error with full context
    this.logger.error(
      `[${requestId}] ${request.method} ${request.url} - ${status} - ${error}: ${sanitizedMessage}`,
      exception instanceof Error ? exception.stack : String(exception)
    );

    // Sanitize error message for production
    const isProduction = process.env.NODE_ENV === 'production';
    const safeMessage = isProduction && status === 500 ? 'Internal server error' : sanitizedMessage;

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message: safeMessage,
      requestId,
    };

    // Add stack trace in development
    if (!isProduction && exception instanceof Error) {
      (errorResponse as any).stack = exception.stack;
    }

    response.status(status).send(errorResponse);
  }
}
