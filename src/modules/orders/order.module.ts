import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { PrismaModule } from 'src/infra/prisma/prisma.module';
import { LockService } from 'src/shared/locks/lock.service';
import { IdempotencyRepository } from 'src/shared/idempotency/repositories/idempotency.repository';
import { PrismaIdempotencyRepository } from 'src/shared/idempotency/repositories/prisma-idempotency.repository';
import { BullModule } from '@nestjs/bullmq';
import { OrderProcessor } from './processors/order.processor';
import { OrderRepository } from './repositories/order.repository';
import { PrismaOrderRepository } from './repositories/prisma-order.repository';

@Module({
  imports: [PrismaModule, BullModule.registerQueue({ name: 'orders' })],
  controllers: [OrderController],
  providers: [
    OrderService,
    OrderProcessor,
    LockService,
    { provide: OrderRepository, useClass: PrismaOrderRepository },
    { provide: IdempotencyRepository, useClass: PrismaIdempotencyRepository },
  ],
})
export class OrderModule {}
