import { IdempotencyStatus } from '@prisma/client';

export class Idempotency {
  id?: string;
  idempotencyKey: string;
  status: IdempotencyStatus;
  response?: unknown;
  orderId?: string;
  createdAt: Date;

  constructor(partial: Partial<Idempotency>) {
    Object.assign(this, partial);
  }
}
