import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import Redis, { Redis as RedisType } from 'ioredis';
import { EnvService } from '../config/env.service';

@Injectable()
export class RedisService implements OnModuleInit {
  private readonly logger = new Logger('RedisService');
  private client!: RedisType;

  constructor(private envService: EnvService) {}

  async onModuleInit() {
    this.logger.log('Inicializando conexão Redis');
    try {
      this.client = new Redis(this.envService.getString('REDIS_URL'));
      this.client.on('connect', () => this.logger.log('Conectado ao Redis'));
      this.client.on('error', (error) => this.logger.error('Erro na conexão Redis', (error as Error).message));
      this.client.on('ready', () => this.logger.log('Redis pronto para operações'));
    } catch (error) {
      this.logger.error('Falha ao inicializar Redis', (error as Error).message);
      throw error;
    }
  }

  getClient(): RedisType {
    return this.client;
  }

  async get(key: string): Promise<string | null> {
    this.logger.debug(`GET Redis key: ${key}`);
    try {
      const result = await this.client.get(key);
      this.logger.debug(`GET Redis result: ${result ? 'found' : 'not found'}`);
      return result;
    } catch (error) {
      this.logger.error(`Erro GET Redis key: ${key}`, (error as Error).message);
      throw error;
    }
  }

  async set(key: string, value: string, exSeconds?: number): Promise<void> {
    this.logger.debug(`SET Redis key: ${key}, ttl: ${exSeconds || 'none'}`);
    try {
      if (exSeconds) {
        await this.client.setex(key, exSeconds, value);
      } else {
        await this.client.set(key, value);
      }
      this.logger.debug(`SET Redis success for key: ${key}`);
    } catch (error) {
      this.logger.error(`Erro SET Redis key: ${key}`, (error as Error).message);
      throw error;
    }
  }

  async del(key: string): Promise<void> {
    this.logger.debug(`DEL Redis key: ${key}`);
    try {
      await this.client.del(key);
      this.logger.debug(`DEL Redis success for key: ${key}`);
    } catch (error) {
      this.logger.error(`Erro DEL Redis key: ${key}`, (error as Error).message);
      throw error;
    }
  }

  async flushAll(): Promise<void> {
    this.logger.warn('FLUSHALL Redis - limpando todo o cache');
    try {
      await this.client.flushall();
      this.logger.warn('FLUSHALL Redis concluído');
    } catch (error) {
      this.logger.error('Erro FLUSHALL Redis', (error as Error).message);
      throw error;
    }
  }

  async onModuleDestroy() {
    this.logger.log('Desconectando Redis');
    try {
      await this.client.quit();
      this.logger.log('Redis desconectado com sucesso');
    } catch (error) {
      this.logger.error('Erro ao desconectar Redis', (error as Error).message);
    }
  }

  async ping(): Promise<string> {
    this.logger.debug('PING Redis');
    try {
      const result = await this.client.ping();
      this.logger.debug(`PING Redis response: ${result}`);
      return result;
    } catch (error) {
      this.logger.error('Erro PING Redis', (error as Error).message);
      throw error;
    }
  }
}
