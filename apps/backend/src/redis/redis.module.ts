import { Global, Module } from '@nestjs/common';
import { RedisService } from './redis.service';
import { EnvService } from '../config/env.service';

@Global()
@Module({
  providers: [RedisService, EnvService],
  exports: [RedisService],
})
export class RedisModule {}
