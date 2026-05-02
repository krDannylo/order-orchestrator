import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderService } from './order.service';

@Controller('webhooks')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post('orders')
  async receiveOrder(@Body() createOrderDto: CreateOrderDto): Promise<any> {
    return this.orderService.handleWebhook(createOrderDto);
  }
}
