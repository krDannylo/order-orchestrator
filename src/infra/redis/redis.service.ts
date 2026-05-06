import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis;

  onModuleInit() {
    this.client = new Redis({
      host: process.env.REDIS_HOST ?? 'localhost',
      port: Number(process.env.REDIS_PORT) || 6379,
    });

    this.client.on('connect', () => this.logger.log('Redis conectado'));
    this.client.on('error', (err) => this.logger.error('Redis erro:', err));
  }

  async onModuleDestroy() {
    await this.client.quit();
  }

  async set(
    key: string,
    value: string,
    ttlSeconds?: number,
    nx?: boolean,
  ): Promise<boolean> {
    if (ttlSeconds && nx) {
      const result = await this.client.set(key, value, 'EX', ttlSeconds, 'NX');
      console.log('Res: ', result);
      return result === 'OK';
    }

    if (ttlSeconds) {
      await this.client.set(key, value, 'EX', ttlSeconds);
      return true;
    }

    await this.client.set(key, value);
    return false;
  }

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }
}
