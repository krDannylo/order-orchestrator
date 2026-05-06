import { Injectable } from '@nestjs/common';
import { OrderRepository as OrderRepositoryInterface } from './order.repository';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { Order } from '../entities/order.entity';
import { OrderMapper } from '../mappers/order.mapper';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class PrismaOrderRepository implements OrderRepositoryInterface {
  constructor(private prisma: PrismaService) {}

  async create(order: Order): Promise<Order> {
    const data = await this.prisma.order.create({
      data: OrderMapper.toPrisma(order),
      include: { items: true },
    });

    return OrderMapper.toDomain(data);
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<void> {
    await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
    });
  }
}
