import { Idempotency as IdempotencyRaw, Prisma } from '@prisma/client';
import { Idempotency } from '../entities/idempotency.entity';

export class IdempotencyMapper {
  static toDomain(raw: IdempotencyRaw): Idempotency {
    return new Idempotency({
      id: raw.id,
      idempotencyKey: raw.idempotencyKey,
      status: raw.status,
      response: raw.response ?? undefined,
      orderId: raw.orderId ?? undefined,
      createdAt: raw.createdAt,
    });
  }
}
