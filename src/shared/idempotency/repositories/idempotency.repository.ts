import { Idempotency } from '../entities/idempotency.entity';

export abstract class IdempotencyRepository {
  abstract resolveIdempotency(idempotency: string): Promise<boolean>;
  abstract findByKey(idempontecyKey: string): Promise<Idempotency | null>;
  abstract updateOrderId(
    idempontecyKey: string,
    orderId: string,
  ): Promise<void>;
  abstract markAsSuccess(idempontecyKey: string): Promise<void>;
  abstract markAsFailed(idempontecyKey: string): Promise<void>;
}
