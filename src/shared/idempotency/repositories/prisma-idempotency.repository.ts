import { Injectable } from '@nestjs/common';
import { IdempotencyRepository as IdempotencyRepositoryInterface } from './idempotency.repository';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { Idempotency } from '../entities/idempotency.entity';
import { IdempotencyStatus, Prisma } from '@prisma/client';
import { IdempotencyMapper } from '../mappers/idempotency.mapper';

@Injectable()
export class PrismaIdempotencyRepository implements IdempotencyRepositoryInterface {
  constructor(private prisma: PrismaService) {}

  async resolveIdempotency(idempotency: string): Promise<boolean> {
    try {
      await this.prisma.idempotency.create({
        data: {
          idempotencyKey: idempotency,
          status: 'PROCESSING',
        },
      });

      return true;
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        return false;
      }
      throw err;
    }
  }

  async findByKey(idempotencyKey: string): Promise<Idempotency | null> {
    const raw = await this.prisma.idempotency.findUnique({
      where: { idempotencyKey },
    });
    console.log('Data: ', raw);

    return raw ? IdempotencyMapper.toDomain(raw) : null;
  }

  async updateOrderId(idempotencyKey: string, orderId: string): Promise<void> {
    await this.prisma.idempotency.update({
      where: { idempotencyKey },
      data: { orderId },
    });
  }

  async markAsSuccess(idempotencyKey: string): Promise<void> {
    await this.prisma.idempotency.update({
      where: { idempotencyKey },
      data: { status: IdempotencyStatus.SUCCESS },
    });
  }

  async markAsFailed(idempotencyKey: string): Promise<void> {
    await this.prisma.idempotency.update({
      where: { idempotencyKey },
      data: { status: IdempotencyStatus.FAILED },
    });
  }
}
