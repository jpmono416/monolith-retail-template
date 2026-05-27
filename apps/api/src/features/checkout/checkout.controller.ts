import { Body, Controller, Post } from '@nestjs/common';
import type { MockOrderResponse } from '@monolith/types';
import { CheckoutService } from './checkout.service';
import { CreateMockOrderDto } from './dto/create-mock-order.dto';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post('mock-order')
  createMockOrder(@Body() body: CreateMockOrderDto): Promise<MockOrderResponse> {
    return this.checkoutService.createMockOrder(body);
  }
}
