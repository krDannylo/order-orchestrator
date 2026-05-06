import { OrderStatus } from '@prisma/client';
import { Order } from '../entities/order.entity';

export abstract class OrderRepository {
  abstract create(order: Order): Promise<Order>;
  abstract updateStatus(orderId: string, status: OrderStatus): Promise<void>;
}
