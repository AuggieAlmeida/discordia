import { Injectable } from '@nestjs/common';
import { RedisService } from '../../redis/redis.service';

@Injectable()
export class TokenBlacklistService {
  constructor(private readonly redisService: RedisService) {}

  /**
   * Add token to blacklist
   * @param token - JWT token to blacklist
   * @param expiresIn - Expiration time in seconds
   */
  async blacklistToken(token: string, expiresIn: number): Promise<void> {
    const key = `blacklist:${token}`;
    await this.redisService.set(key, 'true', expiresIn);
  }

  /**
   * Check if token is blacklisted
   * @param token - JWT token to check
   * @returns true if blacklisted, false otherwise
   */
  async isTokenBlacklisted(token: string): Promise<boolean> {
    const key = `blacklist:${token}`;
    const result = await this.redisService.get(key);
    return result === 'true';
  }

  /**
   * Remove token from blacklist (for testing purposes)
   * @param token - JWT token to remove
   */
  async removeFromBlacklist(token: string): Promise<void> {
    const key = `blacklist:${token}`;
    await this.redisService.del(key);
  }
}
