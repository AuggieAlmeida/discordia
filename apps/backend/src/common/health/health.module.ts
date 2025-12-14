import { Module } from '@nestjs/common';
import { HealthController } from '../controllers/health.controller';
import { CoreModule } from '../../core/core.module';
import { RedisModule } from '../../redis/redis.module';

/**
 * Health Module - Exporta health check endpoints
 */
@Module({
  imports: [CoreModule, RedisModule],
  controllers: [HealthController],
})
export class HealthModule {}
