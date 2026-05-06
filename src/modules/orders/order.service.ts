import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { RedisService } from 'src/infra/redis/redis.service';
import { LockService } from 'src/shared/locks/lock.service';
import { IdempotencyRepository } from 'src/shared/idempotency/repositories/idempotency.repository';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { IdempotencyStatus } from '@prisma/client';

@Injectable()
export class OrderService {
  constructor(
    @InjectQueue('orders') private orderQueue: Queue,
    private readonly lockService: LockService,
    private readonly redis: RedisService,
    private readonly idempotencyRepository: IdempotencyRepository,
  ) {}

  async handleWebhook(orderDto: CreateOrderDto) {
    const key = orderDto.idempotencyKey;
    const locked = await this.lockService.acquire(key);

    if (!locked) {
      const cached = await this.redis.get(key);
      if (cached) return cached;

      return this.idempotencyRepository.findByKey(key);
    }

    try {
      const inserted = await this.idempotencyRepository.resolveIdempotency(key);

      if (!inserted) {
        const cached = await this.redis.get(key);
        if (cached) return cached;

        return this.idempotencyRepository.findByKey(key);
      }

      await this.orderQueue.add('process-order', { order: orderDto });
      await this.redis.set(key, IdempotencyStatus.PROCESSING, 3600);
      return { message: 'Order received', idempotencyKey: key };
    } finally {
      await this.lockService.release(key);
    }
  }
}
