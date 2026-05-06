import { Module } from '@nestjs/common';
import { OrderModule } from '../orders/order.module';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from 'src/infra/redis/redis.module';
import { BullModule } from '@nestjs/bullmq';
import { BullBoardModule } from '@bull-board/nestjs';
import { ExpressAdapter } from '@bull-board/express';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST ?? 'localhost',
        port: Number(process.env.REDIS_HOST) || 6379,
      },
    }),
    BullModule.registerQueue({
      name: 'orders',
    }),
    BullBoardModule.forRoot({
      route: '/queues',
      adapter: ExpressAdapter,
    }),
    BullBoardModule.forFeature({
      name: 'orders',
      adapter: BullMQAdapter,
    }),
    RedisModule,
    OrderModule,
  ],
})
export class AppModule {}
