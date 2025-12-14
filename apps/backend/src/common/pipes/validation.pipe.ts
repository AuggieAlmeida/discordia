import { Injectable, ValidationPipe, BadRequestException } from '@nestjs/common';
import { SecurityConfig } from '../../config/security.config';

@Injectable()
export class SecureValidationPipe extends ValidationPipe {
  constructor() {
    super({
      whitelist: true, // Remove properties not in DTO
      forbidNonWhitelisted: true, // Throw error for non-whitelisted properties
      transform: true, // Transform payloads to DTO instances
      disableErrorMessages: process.env.NODE_ENV === 'production', // Hide detailed errors in production
      exceptionFactory: (errors) => {
        // Sanitize error messages to prevent information leakage
        const sanitizedErrors = errors.map(error => ({
          field: error.property,
          constraints: error.constraints ? Object.keys(error.constraints) : [],
        }));

        return new BadRequestException({
          message: 'Validation failed',
          errors: sanitizedErrors,
        });
      },
    });
  }

  transform(value: any, metadata: any) {
    // Sanitize input before validation
    if (typeof value === 'string') {
      value = SecurityConfig.isXssSafe(value) ? value : '';
    } else if (typeof value === 'object' && value !== null) {
      value = this.sanitizeObject(value);
    }

    return super.transform(value, metadata);
  }

  private sanitizeObject(obj: any): any {
    if (!obj || typeof obj !== 'object') {
      return obj;
    }

    const sanitized = Array.isArray(obj) ? [...obj] : { ...obj };

    for (const key in sanitized) {
      if (typeof sanitized[key] === 'string') {
        // Basic XSS check
        sanitized[key] = SecurityConfig.isXssSafe(sanitized[key]) ? sanitized[key] : '';
      } else if (typeof sanitized[key] === 'object') {
        sanitized[key] = this.sanitizeObject(sanitized[key]);
      }
    }

    return sanitized;
  }
}
