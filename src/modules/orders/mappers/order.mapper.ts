import { Order as PrismaOrder, OrderItem, Prisma } from '@prisma/client';
import { Order } from '../entities/order.entity';

type OrderRaw = PrismaOrder & { items: OrderItem[] };

export class OrderMapper {
  static toDomain(raw: OrderRaw): Order {
    return new Order({
      id: raw.id,
      orderId: raw.orderId,
      customerName: raw.customerName,
      customerEmail: raw.customerEmail,
      status: raw.status,
      items:
        raw.items?.map((item) => ({
          id: item.id,
          sku: item.sku,
          qty: item.qty,
          unitPrice: Number(item.unitPrice),
        })) ?? [],
      createdAt: raw.createdAt,
    });
  }

  static toPrisma(entity: Order): Prisma.OrderUncheckedCreateInput {
    return {
      id: entity.id,
      orderId: entity.orderId,
      customerName: entity.customerName,
      customerEmail: entity.customerEmail,
      status: entity.status,
      items: {
        create: entity.items.map((item) => ({
          sku: item.sku,
          qty: item.qty,
          unitPrice: item.unitPrice,
        })),
      },
      createdAt: entity.createdAt,
    };
  }
}
