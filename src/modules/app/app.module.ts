import { Module } from '@nestjs/common';
import { OrderModule } from '../orders/order.module';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from 'src/infra/redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    RedisModule,
    OrderModule,
  ],
})
export class AppModule {}
