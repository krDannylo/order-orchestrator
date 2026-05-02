import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor() {}

  async handleWebhook(orderDto: CreateOrderDto) {
    return orderDto;
  }
}
