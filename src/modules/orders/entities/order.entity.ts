import { OrderStatus } from '@prisma/client';
import { OrderItem } from './order-item.entity';

export class Order {
  id?: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: Date;

  constructor(partial: Partial<Order>) {
    Object.assign(this, partial);
  }
}
