import { Injectable } from '@nestjs/common';
import { RedisService } from '../../infra/redis/redis.service';
import { IdempotencyStatus } from '@prisma/client';

@Injectable()
export class LockService {
  constructor(private redis: RedisService) {}

  async acquire(key: string): Promise<boolean> {
    const acquired = await this.redis.set(`lock:${key}`, 'locked', 300, true);
    return acquired;
  }

  async release(key: string): Promise<void> {
    await this.redis.del(`lock:${key}`);
  }
}
