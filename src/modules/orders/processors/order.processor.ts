import { Processor, WorkerHost } from '@nestjs/bullmq';
import { CreateOrderDto } from '../dto/create-order.dto';
import { RedisService } from 'src/infra/redis/redis.service';
import { OrderStatus } from '@prisma/client';
import { OrderRepository } from '../repositories/order.repository';
import { IdempotencyRepository } from 'src/shared/idempotency/repositories/idempotency.repository';
import { Job } from 'bullmq';
import { Order } from '../entities/order.entity';

@Processor('orders')
export class OrderProcessor extends WorkerHost {
  constructor(
    private readonly redis: RedisService,
    private readonly orderRepository: OrderRepository,
    private readonly idempotencyRepository: IdempotencyRepository,
  ) {
    super();
  }
  async process(job: Job): Promise<void> {
    console.log('Job received:', job.name, job.id);
    try {
      switch (job.name) {
        case 'process-order':
          await this.handleProcessOrder(job);
          break;
      }
    } catch (error) {
      console.error('Processor error:', error.message);
      throw error;
    }
  }

  private async handleProcessOrder(job: Job<{ order: CreateOrderDto }>) {
    const { order } = job.data;

    const orderEntity = new Order({
      orderId: order.orderId,
      customerName: order.customer.name,
      customerEmail: order.customer.email,
      status: OrderStatus.RECEIVED,
      items: order.items.map((item) => ({
        sku: item.sku,
        qty: item.qty,
        unitPrice: item.unitPrice,
      })),
    });

    const created = await this.orderRepository.create(orderEntity);
    await this.idempotencyRepository.updateOrderId(
      order.idempotencyKey,
      created.id!,
    );

    //Enriquencimento

    //Atualização de Status
    await this.orderRepository.updateStatus(created.id!, OrderStatus.COMPLETED);
    await this.idempotencyRepository.markAsSuccess(order.idempotencyKey);
    await this.redis.set(order.idempotencyKey, 'SUCCESS', 3600);
  }
}
