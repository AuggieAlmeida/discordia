import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';
import { ConfigurationModule } from './config/configuration.module';
import { CoreModule } from './core/core.module';
import { RedisModule } from './redis/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { HealthModule } from './common/health.module';
import { LoggingInterceptor } from './common/interceptors';
import { GlobalExceptionFilter } from './common/filters';
import { TokenBlacklistService } from './common/services/token-blacklist.service';

@Module({
  imports: [
    ConfigurationModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000, // 1 minute in milliseconds
          limit: 60, // 60 requests per minute
        },
      ],
    }),
    CoreModule,
    RedisModule,
    AuthModule,
    UsersModule,
    HealthModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
    TokenBlacklistService,
  ],
})
export class AppModule {}
